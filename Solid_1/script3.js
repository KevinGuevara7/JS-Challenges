class CuentaAhorro {
  constructor(saldo) {
    this.saldo = saldo;
  }

  depositar(monto) {
    this.saldo += monto;
  }

}

class CuentaCorriente {
  constructor(saldo) {
    this.saldo = saldo;
  }

  depositar(monto) {
    this.saldo += monto;
  }

  retirar(monto) {
    if (monto > this.saldo) {
      throw new Error("Fondos insuficientes");
    }
    this.saldo -= monto;
  }
}


const ahorro = new CuentaAhorro(1000);
ahorro.depositar(500);

const corriente = new CuentaCorriente(1000);
corriente.retirar(300);

