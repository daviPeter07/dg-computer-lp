<?php

/**
 * Recebe o site da DG Computer na HostGator (mesmo esquema do deploy do Operis).
 *
 * O workflow "Publicar na HostGator" envia por FTPS, para a pasta do domínio
 * (public_html/dg), o _publicar.zip com o build e este arquivo como _publicar.php,
 * e depois chama este arquivo via POST com o token. Ele:
 *   1. extrai o zip numa pasta temporária;
 *   2. troca cada pasta e arquivo do site (pastas são trocadas de uma vez, por rename);
 *   3. apaga o que a publicação anterior enviou e esta não trouxe (chunks antigos etc.);
 *   4. mantém no .htaccess novo os blocos gerados pelo cPanel (versão do PHP, que o
 *      /operis herda desta pasta).
 *
 * Só mexe no que o próprio site publica, listado em .publicado.json. A pasta operis,
 * .well-known, cgi-bin e qualquer outro arquivo que já estava no servidor ficam intactos.
 * O token fica no servidor só como hash SHA-256, preenchido pelo workflow.
 */
const TOKEN_SHA256 = '__DEPLOY_TOKEN_SHA256__';

/** Nunca são tocados, mesmo que venham no zip. */
const PROTEGIDOS = ['operis', '.well-known', 'cgi-bin', '_publicar.php', '_publicar.zip', '.publicado.json'];

const MANIFESTO = '.publicado.json';

header('Content-Type: application/json');

$log = [];

function passo(string $mensagem): void
{
    global $log;
    $log[] = '['.date('H:i:s').'] '.$mensagem;
}

function responder(int $status, bool $ok, ?string $erro = null): void
{
    global $log;
    http_response_code($status);
    echo json_encode(['ok' => $ok, 'error' => $erro, 'log' => $log], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function apagar(string $caminho): void
{
    if (is_link($caminho) || is_file($caminho)) {
        unlink($caminho);

        return;
    }

    if (! is_dir($caminho)) {
        return;
    }

    foreach (new RecursiveIteratorIterator(
        new RecursiveDirectoryIterator($caminho, FilesystemIterator::SKIP_DOTS),
        RecursiveIteratorIterator::CHILD_FIRST
    ) as $item) {
        $item->isDir() && ! $item->isLink() ? rmdir($item->getPathname()) : unlink($item->getPathname());
    }

    rmdir($caminho);
}

/** Coloca $origem no lugar de $destino; o destino antigo só some depois que o novo está no lugar. */
function trocar(string $origem, string $destino): void
{
    $antigo = $destino.'.antigo';
    apagar($antigo);

    if (file_exists($destino) && ! rename($destino, $antigo)) {
        throw new RuntimeException("Falha ao tirar {$destino} do lugar");
    }

    if (! rename($origem, $destino)) {
        if (file_exists($antigo)) {
            rename($antigo, $destino);
        }

        throw new RuntimeException("Falha ao colocar {$destino} no lugar");
    }

    apagar($antigo);
}

/** Blocos "BEGIN/END cPanel-generated" do .htaccess atual (versão do PHP, php.ini). */
function blocosDoCpanel(string $htaccess): string
{
    if (! is_file($htaccess)) {
        return '';
    }

    preg_match_all('/^#[^\n]*BEGIN cPanel-generated.*?^#[^\n]*END cPanel-generated[^\n]*$/ms', (string) file_get_contents($htaccess), $blocos);

    return implode("\n\n", $blocos[0]);
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    responder(405, false, 'Method not allowed');
}

// Vai como campo de formulário: o ModSecurity da HostGator recusa POST sem corpo.
$token = (string) ($_POST['token'] ?? '');

if ($token === '' || ! hash_equals(TOKEN_SHA256, hash('sha256', $token))) {
    responder(403, false, 'Forbidden');
}

@set_time_limit(0);
ignore_user_abort(true);

$web = __DIR__;
$zipPath = $web.'/_publicar.zip';
$novo = $web.'/.publicar-novo';

try {
    passo('PHP '.PHP_VERSION.' | pasta: '.$web);

    if (! class_exists(ZipArchive::class)) {
        throw new RuntimeException('Extensão zip (ZipArchive) não está habilitada no PHP.');
    }

    if (! is_file($zipPath)) {
        throw new RuntimeException("Pacote não encontrado em {$zipPath}.");
    }

    // 1. Extrai
    apagar($novo);
    $zip = new ZipArchive;

    if ($zip->open($zipPath) !== true || ! $zip->extractTo($novo)) {
        throw new RuntimeException('Não foi possível extrair o _publicar.zip.');
    }

    $zip->close();

    if (! is_file($novo.'/index.html')) {
        throw new RuntimeException('O pacote não tem index.html; nada foi trocado.');
    }

    $meta = json_decode((string) @file_get_contents($novo.'/'.MANIFESTO), true) ?: [];
    apagar($novo.'/'.MANIFESTO);
    passo('Pacote extraído: commit '.($meta['commit'] ?? '?'));

    // O .htaccess novo leva junto os blocos do cPanel do atual
    $cpanel = blocosDoCpanel($web.'/.htaccess');

    if ($cpanel !== '') {
        file_put_contents($novo.'/.htaccess', $cpanel."\n\n".file_get_contents($novo.'/.htaccess'));
        passo('Blocos do cPanel mantidos no .htaccess');
    }

    // 2. Troca o que veio no pacote (.htaccess por último, quando o resto já está no lugar)
    $entradas = array_values(array_diff(scandir($novo), ['.', '..']));
    $entradas = array_values(array_diff($entradas, PROTEGIDOS));
    usort($entradas, fn ($a, $b) => ($a === '.htaccess') <=> ($b === '.htaccess'));

    foreach ($entradas as $nome) {
        trocar($novo.'/'.$nome, $web.'/'.$nome);
    }

    passo(count($entradas).' itens publicados');

    // 3. Apaga o que a publicação anterior enviou e esta não trouxe
    $anteriores = json_decode((string) @file_get_contents($web.'/'.MANIFESTO), true)['entradas'] ?? [];
    $sobras = array_diff($anteriores, $entradas, PROTEGIDOS);

    foreach ($sobras as $nome) {
        if ($nome !== '' && strpbrk($nome, '/\\') === false) {
            apagar($web.'/'.$nome);
        }
    }

    passo(count($sobras).' itens antigos removidos');

    file_put_contents($web.'/'.MANIFESTO, json_encode([
        'commit' => $meta['commit'] ?? null,
        'publicado_em' => date('c'),
        'entradas' => $entradas,
    ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));

    // 4. Limpeza
    apagar($novo);
    @unlink($zipPath);
    passo('Publicação concluída.');

    responder(200, true);
} catch (Throwable $erro) {
    passo('ERRO: '.$erro->getMessage());
    responder(500, false, $erro->getMessage());
}
