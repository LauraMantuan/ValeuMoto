
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';
import { useFocusEffect} from "expo-router";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

type Destino = 'Prefeitura' | 'Vila Nova Paulista';

type Rota = {
  nome: string;
  cor: string;
  imagem: any;
  proximaSaida: string;
  previsao: string;
  ida: string[];
  volta: string[];
};

const rotas: Record<Destino, Rota[]> = {
  Prefeitura: [
    {
      nome: 'Cidade Nova',
      cor: '#2874CB',
      imagem: require('../../../assets/gifs/mapa-prefeitura-cidade.jpg'),
      proximaSaida: '08:15',
      previsao: '14 min',
      ida: [
        'Rodoviária (início)',
        'Prefeitura Municipal',
        'Avenida Brasil',
        'Jardim Primavera',
        'Confiança',
        'Vila Esperança',
        'Maria Helena',
        'Jardim das Flores',
        'Parque da Colina',
        'Residencial Bela Vista',
        'Jardim Europa',
        'Vila Paulista',
        'Jardim Alvorada',
        'Residencial Novo Horizonte',
      ],
      volta: [
        'Residencial Novo Horizonte',
        'Jardim Alvorada',
        'Vila Paulista',
        'Jardim Europa',
        'Residencial Bela Vista',
        'Parque da Colina',
        'Jardim das Flores',
        'Maria Helena',
        'Vila Esperança',
        'Confiança',
        'Jardim Primavera',
        'Avenida Brasil',
        'Prefeitura Municipal',
        'Rodoviária (chegada)',
      ],
    },
    {
      nome: 'Facciolo',
      cor: '#20A66B',
      imagem: require('../../../assets/gifs/mapa-prefeitura-facciolo.jpg'),
      proximaSaida: '08:30',
      previsao: '20 min',
      ida: [
        'Rodoviária (início)',
        'Prefeitura Municipal',
        'Centro',
        'Hospital Santa Casa',
        'Vila Nova Paulista',
        'Jardim Aparecida',
        'Planalto Verde',
        'Antônio de Conti',
        'Jardim São José',
        'Vila Industrial',
        'Jardim das Palmeiras',
        'Residencial Bela Vista',
        'Jardim Alvorada',
      ],
      volta: [
        'Jardim Alvorada',
        'Residencial Bela Vista',
        'Jardim das Palmeiras',
        'Vila Industrial',
        'Jardim São José',
        'Antônio de Conti',
        'Planalto Verde',
        'Jardim Aparecida',
        'Vila Nova Paulista',
        'Hospital Santa Casa',
        'Centro',
        'Prefeitura Municipal',
        'Rodoviária (chegada)',
      ],
    },
  ],

  'Vila Nova Paulista': [
    {
      nome: 'Facciolo',
      cor: '#20A66B',
      imagem: require('../../../assets/gifs/mapa-vila-facciolo.jpg'),
      proximaSaida: '08:30',
      previsao: '20 min',
      ida: [
        'Rodoviária (início)',
        'Prefeitura Municipal',
        'Centro',
        'Hospital Santa Casa',
        'Vila Nova Paulista',
        'Jardim Aparecida',
        'Planalto Verde',
        'Antônio de Conti',
        'Jardim São José',
        'Vila Industrial',
        'Jardim das Palmeiras',
        'Residencial Bela Vista',
        'Jardim Alvorada',
      ],
      volta: [
        'Jardim Alvorada',
        'Residencial Bela Vista',
        'Jardim das Palmeiras',
        'Vila Industrial',
        'Jardim São José',
        'Antônio de Conti',
        'Planalto Verde',
        'Jardim Aparecida',
        'Vila Nova Paulista',
        'Hospital Santa Casa',
        'Centro',
        'Prefeitura Municipal',
        'Rodoviária (chegada)',
      ],
    },
    {
      nome: 'Leonor Mendes',
      cor: '#D58B24',
      imagem: require('../../../assets/gifs/mapa-vila-leonor.jpg'),
      proximaSaida: '08:45',
      previsao: '25 min',
      ida: [
        'Rodoviária (início)',
        'Vila Nova Paulista',
        'Jardim Aparecida',
        'Bairro Alto',
        'Cemitério',
        'Bertolini 1',
        'SESI',
        'Jardim São José',
        'Vila Industrial',
        'Jardim Planalto',
        'Residencial das Palmeiras',
        'Jardim América',
        'Parque das Acácias',
      ],
      volta: [
        'Parque das Acácias',
        'Jardim América',
        'Residencial das Palmeiras',
        'Jardim Planalto',
        'Vila Industrial',
        'Jardim São José',
        'SESI',
        'Bertolini 1',
        'Cemitério',
        'Bairro Alto',
        'Jardim Aparecida',
        'Vila Nova Paulista',
        'Rodoviária (chegada)',
      ],
    },
  ],
};

export default function Mapa() {
  const [destino, setDestino] = useState<Destino | null>(null);
  const [rotaSelecionada, setRotaSelecionada] = useState<string | null>(null);
  const [pesquisa, setPesquisa] = useState('');
  const [saldoAtual, setSaldo] = useState(0);
  const [email, setEmail] = useState("");

  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [])
  )

  async function carregarDados() {
    const emailSalvo = await AsyncStorage.getItem("@usuario_email");

    if (emailSalvo) {
      setEmail(emailSalvo);
      const saldoSalvo = await AsyncStorage.getItem(`@saldo_${emailSalvo}`);
      if (saldoSalvo !== null) {
        setSaldo(parseFloat(saldoSalvo));
      } else {
        setSaldo(0.0);
      }
    } else {
      setEmail("");
    }
  }

  function abrirDestino(novoDestino: Destino) {
    setDestino(novoDestino);
    setRotaSelecionada(null);
  }

  function voltarInicio() {
    setDestino(null);
    setRotaSelecionada(null);
  }

  const rotasDoDestino = destino ? rotas[destino] : [];

  const rotaAtual =
    rotasDoDestino.find((rota) => rota.nome === rotaSelecionada) ||
    rotasDoDestino[0];

  return (
    <View style={styles.container}>
      {destino === null ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollInicial}
        >
          <View style={styles.headerInicial}>
            <View style={styles.logoLinha}>
              <Text style={styles.logoIcone}>🚌</Text>
              <Text style={styles.logo}>ValeuMotô!</Text>
            </View>

            <View style={styles.saudacao}>
              <Text style={styles.saudacaoTexto}>Olá, Passageiro!</Text>

              <View style={styles.saldo}>
                <Text style={styles.saldoTexto}>Saldo</Text>
                <Text style={styles.saldoValor}>
                  {`R$ ${saldoAtual.toFixed(2)}`}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.pesquisa}>
            <Text style={styles.lupa}>🔎</Text>
            <TextInput
              placeholder="Para onde você vai?"
              placeholderTextColor="#999"
              value={pesquisa}
              onChangeText={setPesquisa}
              style={styles.inputPesquisa}
            />
          </View>

          <Text style={styles.tituloSecao}>Destinos populares</Text>

          <View style={styles.destinos}>
            <TouchableOpacity
              style={styles.destinoBotao}
              onPress={() => abrirDestino('Prefeitura')}
            >
              <Text style={styles.destinoTexto}>Prefeitura</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.destinoBotao}
              onPress={() => abrirDestino('Vila Nova Paulista')}
            >
              <Text style={styles.destinoTexto}>Vila Nova Paulista</Text>
            </TouchableOpacity>

            <View style={styles.destinoDesativado}>
              <Text style={styles.destinoTexto}>Jardim Aparecida</Text>
            </View>

            <View style={styles.destinoDesativado}>
              <Text style={styles.destinoTexto}>Rodoviária</Text>
            </View>

            <View style={styles.destinoDesativado}>
              <Text style={styles.destinoTexto}>Escola Estadual</Text>
            </View>
          </View>

          {/* LINHAS EM DESTAQUE */}

          <View style={styles.linhasTitulo}>
            <Text style={styles.tituloSecao}>Linhas em destaque</Text>
            <Text style={styles.aoVivo}>ao vivo</Text>
          </View>

          <Text style={styles.avisoHorario}>
            Horários demonstrativos — não são atualizados em tempo real.
          </Text>

          {/* CIDADE NOVA */}
          <View style={styles.destaque}>
            <View
              style={[
                styles.destaqueBorda,
                { backgroundColor: '#2874CB' },
              ]}
            />

            <View style={styles.destaqueConteudo}>
              <Text style={styles.destaqueNome}>Cidade Nova</Text>

              <Text style={styles.destaqueDescricao}>
                Cidade Nova ⇄ Jardim Planalto
              </Text>

              <Text style={styles.destaqueDescricao}>
                Passa por: Cidade Nova → Centro →
                Jardim Santa Lúcia → Vila Nova
                Paulista → Jardim Planalto
              </Text>

              <View style={styles.horarioLinha}>
                <Text style={styles.horarioTexto}>
                  🕒 Saída: 08:15
                </Text>
                <Text style={styles.previsaoTexto}>14 min</Text>
              </View>
            </View>
          </View>

          {/* FACCIolo */}
          <View style={styles.destaque}>
            <View
              style={[
                styles.destaqueBorda,
                { backgroundColor: '#20A66B' },
              ]}
            />

            <View style={styles.destaqueConteudo}>
              <Text style={styles.destaqueNome}>Facciolo</Text>

              <Text style={styles.destaqueDescricao}>
                Centro ⇄ Núcleo Facciolo
              </Text>

              <Text style={styles.destaqueDescricao}>
                Passa por: Centro → Jardim Santa
                Lúcia → Vila Nova Paulista → Núcleo
                Facciolo → Jardim Aparecida
              </Text>

              <View style={styles.horarioLinha}>
                <Text style={styles.horarioTexto}>
                  🕒 Saída: 08:30
                </Text>
                <Text style={styles.previsaoTexto}>20 min</Text>
              </View>
            </View>
          </View>

          {/* LEONOR MENDES */}
          <View style={styles.destaque}>
            <View
              style={[
                styles.destaqueBorda,
                { backgroundColor: '#D58B24' },
              ]}
            />

            <View style={styles.destaqueConteudo}>
              <Text style={styles.destaqueNome}>Leonor Mendes</Text>

              <Text style={styles.destaqueDescricao}>
                Jardim Planalto ⇄ Leonor Mendes
              </Text>

              <Text style={styles.destaqueDescricao}>
                Passa por: Jardim Planalto → Vila
                Nova Paulista → Núcleo Facciolo →
                Jardim Aparecida → Leonor Mendes
              </Text>

              <View style={styles.horarioLinha}>
                <Text style={styles.horarioTexto}>
                  🕒 Saída: 08:45
                </Text>
                <Text style={styles.previsaoTexto}>25 min</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      ) : (
        <View style={styles.telaRotas}>
          <View style={styles.headerRotas}>
            <TouchableOpacity onPress={voltarInicio}>
              <Text style={styles.voltar}>‹</Text>
            </TouchableOpacity>

            <Text style={styles.headerTitulo}>ValeuMotô!</Text>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.conteudoRotas}
          >
            <Text style={styles.tituloRotas}>Rotas para {destino}</Text>

            <Text style={styles.subtituloRotas}>
              Confira os horários e escolha uma linha para visualizar o trajeto.
            </Text>

            {rotaAtual && (
              <View style={styles.mapaContainer}>
                <Image
                  source={rotaAtual.imagem}
                  style={styles.imagemMapa}
                  resizeMode="contain"
                />
              </View>
            )}

            <View style={styles.linhasTitulo}>
              <Text style={styles.tituloSecao}>Opções de ônibus</Text>
              <Text style={styles.aoVivo}>
                {rotasDoDestino.length} opções
              </Text>
            </View>

            <Text style={styles.avisoHorario}>
              Horários demonstrativos — não são atualizados em tempo real.
            </Text>

            {rotasDoDestino.map((rota) => {
              const expandida = rotaSelecionada === rota.nome;

              return (
                <View key={rota.nome} style={styles.cartaoRota}>
                  <TouchableOpacity
                    style={styles.cabecalhoRota}
                    activeOpacity={0.8}
                    onPress={() =>
                      setRotaSelecionada(expandida ? null : rota.nome)
                    }
                  >
                    <View
                      style={[
                        styles.bordaRota,
                        { backgroundColor: rota.cor },
                      ]}
                    />

                    <View style={styles.infoRota}>
                      <View
                        style={[
                          styles.etiqueta,
                          { backgroundColor: rota.cor },
                        ]}
                      >
                        <Text style={styles.etiquetaTexto}>
                          {rota.nome}
                        </Text>
                      </View>

                      <Text style={styles.textoRota}>
                        {rota.ida[0]} → {rota.ida[rota.ida.length - 1]}
                      </Text>

                      <View style={styles.horarioCartao}>
                        <Text style={styles.horarioTexto}>
                          🕒 Saída: {rota.proximaSaida}
                        </Text>
                        <Text style={styles.previsaoTexto}>
                          {rota.previsao}
                        </Text>
                      </View>

                      <Text style={styles.verTrajeto}>
                        {expandida
                          ? 'Ocultar trajeto ▲'
                          : 'Ver trajeto completo ▼'}
                      </Text>
                    </View>

                    <Text
                      style={[styles.setaRota, { color: rota.cor }]}
                    >
                      {expandida ? '−' : '+'}
                    </Text>
                  </TouchableOpacity>

                  {expandida && (
                    <View style={styles.listaParadas}>
                      <Text style={styles.tituloParadas}>
                        IDA — Rodoviária → Bairros
                      </Text>

                      {rota.ida.map((parada, index) => (
                        <View
                          key={`ida-${index}`}
                          style={styles.parada}
                        >
                          <View style={styles.numeroParada}>
                            <Text style={styles.numeroTexto}>
                              {index + 1}
                            </Text>
                          </View>

                          <Text style={styles.nomeParada}>{parada}</Text>
                        </View>
                      ))}

                      <View style={styles.divisorVolta} />

                      <Text style={styles.tituloParadas}>
                        VOLTA — Bairros → Rodoviária
                      </Text>

                      {rota.volta.map((parada, index) => (
                        <View
                          key={`volta-${index}`}
                          style={styles.parada}
                        >
                          <View style={styles.numeroParada}>
                            <Text style={styles.numeroTexto}>
                              {index + 1}
                            </Text>
                          </View>

                          <Text style={styles.nomeParada}>{parada}</Text>
                        </View>
                      ))}
                    </View>
                  )}
                </View>
              );
            })}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F3FC',
  },

  scrollInicial: {
    paddingHorizontal: 14,
    paddingTop: 48,
    paddingBottom: 25,
  },

  headerInicial: {
    backgroundColor: '#B51B75',
    borderRadius: 25,
    padding: 20,
    marginBottom: 16,
  },

  logoLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  logoIcone: {
    fontSize: 25,
  },

  logo: {
    color: '#fff',
    fontSize: 23,
    fontWeight: 'bold',
  },

  saudacao: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },

  saudacaoTexto: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },

  saldo: {
    backgroundColor: '#D34A9A',
    borderRadius: 15,
    padding: 9,
    alignItems: 'center',
  },

  saldoTexto: {
    color: '#fff',
    fontSize: 11,
  },

  saldoValor: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },

  pesquisa: {
    backgroundColor: '#fff',
    borderRadius: 18,
    height: 55,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    elevation: 3,
    marginBottom: 20,
  },

  lupa: {
    fontSize: 17,
    marginRight: 12,
  },

  inputPesquisa: {
    flex: 1,
    color: '#333',
    fontSize: 14,
  },

  tituloSecao: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222333',
  },

  destinos: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
    marginTop: 12,
    marginBottom: 23,
  },

  destinoBotao: {
    backgroundColor: '#fff',
    borderRadius: 22,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#E2E2EA',
  },

  destinoDesativado: {
    backgroundColor: '#fff',
    borderRadius: 22,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#E2E2EA',
    opacity: 0.8,
  },

  destinoTexto: {
    color: '#292936',
    fontSize: 12,
    fontWeight: '600',
  },

  linhasTitulo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 8,
  },

  aoVivo: {
    color: '#92929C',
    fontSize: 11,
  },

  avisoHorario: {
    color: '#92929C',
    fontSize: 10,
    marginBottom: 10,
  },

  destaque: {
    backgroundColor: '#fff',
    borderRadius: 20,
    flexDirection: 'row',
    overflow: 'hidden',
    marginBottom: 12,
    elevation: 2,
  },

  destaqueBorda: {
    width: 6,
  },

  destaqueConteudo: {
    flex: 1,
    padding: 15,
  },

  destaqueNome: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#20212E',
    marginBottom: 5,
  },

  destaqueDescricao: {
    color: '#858590',
    fontSize: 12,
    lineHeight: 19,
  },

  horarioLinha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },

  horarioTexto: {
    color: '#555563',
    fontSize: 12,
    fontWeight: '600',
  },

  previsaoTexto: {
    color: '#20A66B',
    fontSize: 13,
    fontWeight: 'bold',
  },

  telaRotas: {
    flex: 1,
  },

  headerRotas: {
    marginTop: 48,
    marginHorizontal: 14,
    height: 60,
    borderRadius: 20,
    backgroundColor: '#B51B75',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 18,
  },

  voltar: {
    fontSize: 34,
    color: '#fff',
    fontWeight: 'bold',
  },

  headerTitulo: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },

  conteudoRotas: {
    paddingHorizontal: 14,
    paddingTop: 20,
    paddingBottom: 25,
  },

  tituloRotas: {
    color: '#20212E',
    fontSize: 21,
    fontWeight: 'bold',
  },

  subtituloRotas: {
    color: '#888894',
    fontSize: 12,
    marginTop: 6,
    marginBottom: 14,
  },

  mapaContainer: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 8,
    height: 245,
    marginBottom: 15,
    elevation: 2,
  },

  imagemMapa: {
    width: '100%',
    height: '100%',
  },

  cartaoRota: {
    backgroundColor: '#fff',
    borderRadius: 19,
    marginBottom: 13,
    overflow: 'hidden',
    elevation: 2,
  },

  cabecalhoRota: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    minHeight: 100,
  },

  bordaRota: {
    width: 5,
    alignSelf: 'stretch',
    borderRadius: 5,
    marginRight: 12,
  },

  infoRota: {
    flex: 1,
  },

  etiqueta: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 15,
    marginBottom: 7,
  },

  etiquetaTexto: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },

  textoRota: {
    color: '#858590',
    fontSize: 11,
  },

  horarioCartao: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginRight: 8,
  },

  verTrajeto: {
    color: '#B51B75',
    fontWeight: 'bold',
    fontSize: 12,
    marginTop: 9,
  },

  setaRota: {
    fontSize: 27,
    fontWeight: 'bold',
    marginLeft: 8,
  },

  listaParadas: {
    paddingHorizontal: 16,
    paddingBottom: 18,
  },

  tituloParadas: {
    color: '#292936',
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 12,
  },

  parada: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 11,
  },

  numeroParada: {
    width: 25,
    height: 25,
    borderRadius: 13,
    backgroundColor: '#F8E7F1',
    alignItems: 'center',
    justifyContent: 'center',
  },

  numeroTexto: {
    color: '#B51B75',
    fontSize: 11,
    fontWeight: 'bold',
  },

  nomeParada: {
    color: '#555563',
    fontSize: 12,
    flex: 1,
  },

  divisorVolta: {
    height: 1,
    backgroundColor: '#E9E9EF',
    marginTop: 10,
  },
});

