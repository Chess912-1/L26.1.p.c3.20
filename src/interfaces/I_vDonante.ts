export interface I_vDonante {
  get nombre(): string;
  get montoBolivares(): number;
  get montoDolares(): number;
  mostrar(): void;
  ocultar(): void;
  onAceptar(callback: () => void): void;
  onCancelar(callback: () => void): void;
}
