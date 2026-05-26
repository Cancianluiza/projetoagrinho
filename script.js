// Projeto Agrinho 2026: Sistema de Irrigação Inteligente
// Objetivo: Equilíbrio e economia de recursos hídricos

const int pinoSensor = A0;   // Sensor de umidade do solo conectado na porta Analógica 0
const int pinoBomba = 7;     // Relé da bomba d'água conectado na porta Digital 7
const int pinoLedAviso = 13; // LED indicador de solo seco

// Definição do limite de umidade (ajuste conforme seu sensor)
const int limiteSeco = 600; 

void setup() {
  pinMode(pinoSensor, INPUT);
  pinMode(pinoBomba, OUTPUT);
  pinMode(pinoLedAviso, OUTPUT);
  
  // Garante que a bomba inicie desligada
  digitalWrite(pinoBomba, LOW); 
  
  Serial.begin(9600);
  Serial.println("--- Sistema Agrinho 2026 Inicializado ---");
}

void loop() {
  int leituraUmidade = analogRead(pinoSensor);
  
  Serial.print("Leitura do solo: ");
  Serial.println(leituraUmidade);

  // Se a leitura for maior que o limite, significa que o solo está seco
  if (leituraUmidade > limiteSeco) {
    Serial.println("Solo Seco! Ligando irrigação controlada...");
    digitalWrite(pinoBomba, HIGH);   // Liga a bomba
    digitalWrite(pinoLedAviso, HIGH); // Acende o alerta
  } else {
    Serial.println("Umidade Ideal. Desligando para economizar água.");
    digitalWrite(pinoBomba, LOW);    // Desliga a bomba
    digitalWrite(pinoLedAviso, LOW);  // Apaga o alerta
  }

  delay(5000); // Aguarda 5 segundos antes da próxima leitura para evitar leituras falsas
}