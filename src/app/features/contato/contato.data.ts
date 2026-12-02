import { contato } from '../../core/empresa';
import { IconName } from '../../shared/ui/icon/icon';

export interface Canal {
  icone: IconName;
  rotulo: string;
  valor: string;
  href?: string;
  externo?: boolean;
}

export const canais: Canal[] = [
  {
    icone: 'phone',
    rotulo: 'Telefone e WhatsApp',
    valor: contato.telefone,
    href: contato.telefoneHref,
  },
  { icone: 'mail', rotulo: 'E-mail', valor: contato.email, href: `mailto:${contato.email}` },
  {
    icone: 'map-pin',
    rotulo: 'Endereço',
    valor: `${contato.endereco}, ${contato.cidade}, CEP ${contato.cep}`,
    href: contato.mapa,
    externo: true,
  },
  { icone: 'clock', rotulo: 'Horário', valor: contato.horario },
];

export const assuntos = [
  'Manutenção ou conserto',
  'Suporte de TI para empresa',
  'PC Gamer',
  'Design gráfico ou site',
  'Outro assunto',
];
