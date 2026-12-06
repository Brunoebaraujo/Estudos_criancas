import type { StudyModule } from "./types";

export const geoExame: StudyModule = {
  "id": "ExameGeo7Ano",
  "subject": "Geografia",
  "subjectId": "geografia",
  "collection": "Exame · 7º ano",
  "period": "7º ano",
  "title": "Exame de Geografia · 7º ano",
  "subtitle": "Território, paisagens e população",
  "description": "39 desafios sobre as páginas do livro, com interpretação de mapas, paisagens e dados populacionais.",
  "chapterCount": 5,
  "reviewFacts": [
    "Em 1494, Portugal e Espanha repartiram suas pretensões de domínio por um meridiano. O lado português era o oriental.",
    "As cinco grandes regiões do IBGE reúnem unidades da Federação inteiras, o que facilita organizar dados públicos.",
    "O domínio resulta da interação entre elementos naturais. Um único tipo de planta não basta para defini-lo.",
    "Os povos originários já eram diversos. Doenças introduzidas, violência e escravização provocaram fortes perdas populacionais.",
    "Divida 36.000 por 300. A unidade indica quantos habitantes há, em média, por quilômetro quadrado."
  ],
  "questions": [
    {
      "id": "geo01",
      "chapter": "Formação territorial",
      "topic": "Formação territorial",
      "kind": "conexao",
      "prompt": "Ao traçar a linha de Tordesilhas em um mapa com o norte para cima, de que lado ficam as terras reivindicadas por Portugal?",
      "options": [
        {
          "id": "a",
          "text": "À direita, a leste",
          "feedback": "Em 1494, Portugal e Espanha repartiram suas pretensões de domínio por um meridiano. O lado português era o oriental."
        },
        {
          "id": "b",
          "text": "À esquerda, a oeste",
          "feedback": "Confira a pista. Em 1494, Portugal e Espanha repartiram suas pretensões de domínio por um meridiano. O lado português era o oriental."
        },
        {
          "id": "c",
          "text": "Acima da linha do Equador",
          "feedback": "Confira a pista. Em 1494, Portugal e Espanha repartiram suas pretensões de domínio por um meridiano. O lado português era o oriental."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "Em 1494, Portugal e Espanha repartiram suas pretensões de domínio por um meridiano. O lado português era o oriental.",
      "source": "Livro de Geografia · p. 16–17"
    },
    {
      "id": "geo02",
      "chapter": "Formação territorial",
      "topic": "Formação territorial",
      "kind": "conexao",
      "prompt": "Por que dizer que Tordesilhas dividiu um território vazio distorce a história?",
      "options": [
        {
          "id": "a",
          "text": "As cidades portuguesas já cobriam todo o interior",
          "feedback": "Confira a pista. O acordo entre coroas europeias desconsiderou os territórios e a autonomia dos povos que já viviam aqui."
        },
        {
          "id": "b",
          "text": "Muitos povos indígenas já ocupavam essas terras",
          "feedback": "O acordo entre coroas europeias desconsiderou os territórios e a autonomia dos povos que já viviam aqui."
        },
        {
          "id": "c",
          "text": "A divisão ocorreu depois da independência brasileira",
          "feedback": "Confira a pista. O acordo entre coroas europeias desconsiderou os territórios e a autonomia dos povos que já viviam aqui."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "O acordo entre coroas europeias desconsiderou os territórios e a autonomia dos povos que já viviam aqui.",
      "source": "Livro de Geografia · p. 16–17"
    },
    {
      "id": "geo03",
      "chapter": "Formação territorial",
      "topic": "Formação territorial",
      "kind": "conexao",
      "prompt": "Em 1750, um negociador defende que a fronteira reconheça as áreas efetivamente ocupadas. Que acordo segue essa lógica?",
      "options": [
        {
          "id": "a",
          "text": "Tratado de Tordesilhas",
          "feedback": "Confira a pista. O princípio da posse efetiva ajudou Portugal e Espanha a renegociar limites depois do avanço português para oeste."
        },
        {
          "id": "b",
          "text": "Divisão regional do IBGE",
          "feedback": "Confira a pista. O princípio da posse efetiva ajudou Portugal e Espanha a renegociar limites depois do avanço português para oeste."
        },
        {
          "id": "c",
          "text": "Tratado de Madri",
          "feedback": "O princípio da posse efetiva ajudou Portugal e Espanha a renegociar limites depois do avanço português para oeste."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "O princípio da posse efetiva ajudou Portugal e Espanha a renegociar limites depois do avanço português para oeste.",
      "source": "Livro de Geografia · p. 16–17"
    },
    {
      "id": "geo04",
      "chapter": "Formação territorial",
      "topic": "Formação territorial",
      "kind": "conexao",
      "prompt": "Que sequência ajuda a explicar a passagem da ocupação colonial litorânea para o interior?",
      "options": [
        {
          "id": "a",
          "text": "Extração de pau-brasil e cana no litoral, depois expansão da pecuária e da mineração",
          "feedback": "O litoral favorecia o embarque. A procura de pastagens, minérios e produtos da floresta ampliou os caminhos pelo interior."
        },
        {
          "id": "b",
          "text": "Mineração amazônica, depois cana na fronteira oeste",
          "feedback": "Confira a pista. O litoral favorecia o embarque. A procura de pastagens, minérios e produtos da floresta ampliou os caminhos pelo interior."
        },
        {
          "id": "c",
          "text": "Cafeicultura no extremo oeste, depois pau-brasil no sertão",
          "feedback": "Confira a pista. O litoral favorecia o embarque. A procura de pastagens, minérios e produtos da floresta ampliou os caminhos pelo interior."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "O litoral favorecia o embarque. A procura de pastagens, minérios e produtos da floresta ampliou os caminhos pelo interior.",
      "source": "Livro de Geografia · p. 18–19"
    },
    {
      "id": "geo05",
      "chapter": "Formação territorial",
      "topic": "Formação territorial",
      "kind": "conexao",
      "prompt": "Um mapa colonial mostra mineração em Minas Gerais e cana no litoral no mesmo período. O que se conclui?",
      "options": [
        {
          "id": "a",
          "text": "As duas atividades dependiam das mesmas condições de relevo",
          "feedback": "Confira a pista. Um ciclo indica destaque econômico. O início de outra atividade não encerrava automaticamente a anterior."
        },
        {
          "id": "b",
          "text": "Atividades de diferentes ciclos coexistiam",
          "feedback": "Um ciclo indica destaque econômico. O início de outra atividade não encerrava automaticamente a anterior."
        },
        {
          "id": "c",
          "text": "A mineração começou apenas após desaparecer o açúcar",
          "feedback": "Confira a pista. Um ciclo indica destaque econômico. O início de outra atividade não encerrava automaticamente a anterior."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "Um ciclo indica destaque econômico. O início de outra atividade não encerrava automaticamente a anterior.",
      "source": "Livro de Geografia · p. 18–19"
    },
    {
      "id": "geo06",
      "chapter": "Formação territorial",
      "topic": "Formação territorial",
      "kind": "conexao",
      "prompt": "O que os colonizadores chamavam de drogas do sertão?",
      "options": [
        {
          "id": "a",
          "text": "Metais destinados às casas de fundição",
          "feedback": "Confira a pista. A coleta e o comércio desses produtos contribuíram para a expansão colonial na Amazônia."
        },
        {
          "id": "b",
          "text": "Ferramentas de navegação trazidas de Portugal",
          "feedback": "Confira a pista. A coleta e o comércio desses produtos contribuíram para a expansão colonial na Amazônia."
        },
        {
          "id": "c",
          "text": "Produtos da floresta usados como temperos, corantes e remédios",
          "feedback": "A coleta e o comércio desses produtos contribuíram para a expansão colonial na Amazônia."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "A coleta e o comércio desses produtos contribuíram para a expansão colonial na Amazônia.",
      "source": "Livro de Geografia · p. 18–19"
    },
    {
      "id": "geo07",
      "chapter": "Regionalizações",
      "topic": "Regionalizações",
      "kind": "conexao",
      "prompt": "Um mapa agrupa estados inteiros em Norte, Nordeste, Centro-Oeste, Sudeste e Sul. Que critério de limite ele preserva?",
      "options": [
        {
          "id": "a",
          "text": "As divisas estaduais",
          "feedback": "As cinco grandes regiões do IBGE reúnem unidades da Federação inteiras, o que facilita organizar dados públicos."
        },
        {
          "id": "b",
          "text": "Os contornos das bacias hidrográficas",
          "feedback": "Confira a pista. As cinco grandes regiões do IBGE reúnem unidades da Federação inteiras, o que facilita organizar dados públicos."
        },
        {
          "id": "c",
          "text": "As áreas ocupadas por cada vegetação",
          "feedback": "Confira a pista. As cinco grandes regiões do IBGE reúnem unidades da Federação inteiras, o que facilita organizar dados públicos."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "As cinco grandes regiões do IBGE reúnem unidades da Federação inteiras, o que facilita organizar dados públicos.",
      "source": "Livro de Geografia · p. 22–25"
    },
    {
      "id": "geo08",
      "chapter": "Regionalizações",
      "topic": "Regionalizações",
      "kind": "conexao",
      "prompt": "Duas cidades vizinhas em Minas Gerais e na Bahia têm economias e paisagens semelhantes. Por que podem estar em regiões oficiais diferentes?",
      "options": [
        {
          "id": "a",
          "text": "Um estado precisa ter uma única paisagem",
          "feedback": "Confira a pista. Uma divisa administrativa pode separar áreas com dinâmicas semelhantes. É uma limitação dessa regionalização."
        },
        {
          "id": "b",
          "text": "A divisão oficial acompanha os limites estaduais",
          "feedback": "Uma divisa administrativa pode separar áreas com dinâmicas semelhantes. É uma limitação dessa regionalização."
        },
        {
          "id": "c",
          "text": "Cada cidade escolhe sua própria região",
          "feedback": "Confira a pista. Uma divisa administrativa pode separar áreas com dinâmicas semelhantes. É uma limitação dessa regionalização."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "Uma divisa administrativa pode separar áreas com dinâmicas semelhantes. É uma limitação dessa regionalização.",
      "source": "Livro de Geografia · p. 22–25"
    },
    {
      "id": "geo09",
      "chapter": "Regionalizações",
      "topic": "Regionalizações",
      "kind": "conexao",
      "prompt": "Que legenda pertence ao mapa dos complexos geoeconômicos de Pedro Geiger?",
      "options": [
        {
          "id": "a",
          "text": "Norte, Nordeste e Sul",
          "feedback": "Confira a pista. Geiger agrupou áreas por processos históricos e econômicos. Seus limites podem atravessar estados."
        },
        {
          "id": "b",
          "text": "Amazônia, Centro-Oeste, Nordeste e Concentrada",
          "feedback": "Confira a pista. Geiger agrupou áreas por processos históricos e econômicos. Seus limites podem atravessar estados."
        },
        {
          "id": "c",
          "text": "Amazônia, Nordeste e Centro-Sul",
          "feedback": "Geiger agrupou áreas por processos históricos e econômicos. Seus limites podem atravessar estados."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "Geiger agrupou áreas por processos históricos e econômicos. Seus limites podem atravessar estados.",
      "source": "Livro de Geografia · p. 22–25"
    },
    {
      "id": "geo10",
      "chapter": "Regionalizações",
      "topic": "Regionalizações",
      "kind": "conexao",
      "prompt": "Tocantins aparece no mapa atual, mas não no de 1970. Qual é a explicação?",
      "options": [
        {
          "id": "a",
          "text": "A configuração das unidades da Federação mudou",
          "feedback": "A área já existia. A criação do estado alterou a divisão político-administrativa representada no mapa."
        },
        {
          "id": "b",
          "text": "O IBGE deixou de representar estados pequenos",
          "feedback": "Confira a pista. A área já existia. A criação do estado alterou a divisão político-administrativa representada no mapa."
        },
        {
          "id": "c",
          "text": "O território físico de Tocantins surgiu depois de 1970",
          "feedback": "Confira a pista. A área já existia. A criação do estado alterou a divisão político-administrativa representada no mapa."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "A área já existia. A criação do estado alterou a divisão político-administrativa representada no mapa.",
      "source": "Livro de Geografia · p. 22–25"
    },
    {
      "id": "geo11",
      "chapter": "Regionalizações",
      "topic": "Regionalizações",
      "kind": "conexao",
      "prompt": "São José dos Campos está no Sudeste pelo IBGE. Onde aparece na proposta dos Quatro Brasis?",
      "options": [
        {
          "id": "a",
          "text": "Amazônia",
          "feedback": "Confira a pista. Na proposta de Milton Santos e Maria Laura Silveira, São Paulo integra a Região Concentrada com os demais estados do Sudeste e do Sul."
        },
        {
          "id": "b",
          "text": "Região Concentrada",
          "feedback": "Na proposta de Milton Santos e Maria Laura Silveira, São Paulo integra a Região Concentrada com os demais estados do Sudeste e do Sul."
        },
        {
          "id": "c",
          "text": "Centro-Sul",
          "feedback": "Confira a pista. Na proposta de Milton Santos e Maria Laura Silveira, São Paulo integra a Região Concentrada com os demais estados do Sudeste e do Sul."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "Na proposta de Milton Santos e Maria Laura Silveira, São Paulo integra a Região Concentrada com os demais estados do Sudeste e do Sul.",
      "source": "Livro de Geografia · p. 26–27"
    },
    {
      "id": "geo12",
      "chapter": "Regionalizações",
      "topic": "Regionalizações",
      "kind": "conexao",
      "prompt": "Qual legenda completa os Quatro Brasis de Milton Santos e Maria Laura Silveira?",
      "options": [
        {
          "id": "a",
          "text": "Norte, Nordeste, Centro-Sul e Sul",
          "feedback": "Confira a pista. A proposta considera diferenças socioeconômicas e do meio geográfico. Alterar os critérios muda o agrupamento."
        },
        {
          "id": "b",
          "text": "Amazônico, Cerrado, Caatingas e Pradarias",
          "feedback": "Confira a pista. A proposta considera diferenças socioeconômicas e do meio geográfico. Alterar os critérios muda o agrupamento."
        },
        {
          "id": "c",
          "text": "Amazônia, Nordeste, Centro-Oeste e Concentrada",
          "feedback": "A proposta considera diferenças socioeconômicas e do meio geográfico. Alterar os critérios muda o agrupamento."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "A proposta considera diferenças socioeconômicas e do meio geográfico. Alterar os critérios muda o agrupamento.",
      "source": "Livro de Geografia · p. 26–27"
    },
    {
      "id": "geo13",
      "chapter": "Domínios e transições",
      "topic": "Domínios e transições",
      "kind": "conexao",
      "prompt": "Um pesquisador combina clima, relevo, rios, solos e vegetação para identificar grandes paisagens. Qual proposta ele está aplicando?",
      "options": [
        {
          "id": "a",
          "text": "Domínios morfoclimáticos de Aziz Ab’Sáber",
          "feedback": "O domínio resulta da interação entre elementos naturais. Um único tipo de planta não basta para defini-lo."
        },
        {
          "id": "b",
          "text": "Complexos econômicos de Pedro Geiger",
          "feedback": "Confira a pista. O domínio resulta da interação entre elementos naturais. Um único tipo de planta não basta para defini-lo."
        },
        {
          "id": "c",
          "text": "Regiões oficiais do IBGE",
          "feedback": "Confira a pista. O domínio resulta da interação entre elementos naturais. Um único tipo de planta não basta para defini-lo."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "O domínio resulta da interação entre elementos naturais. Um único tipo de planta não basta para defini-lo.",
      "source": "Livro de Geografia · p. 32–35"
    },
    {
      "id": "geo14",
      "chapter": "Domínios e transições",
      "topic": "Domínios e transições",
      "kind": "conexao",
      "prompt": "Em Santarém, um climograma mostra temperaturas altas todo o ano e chuvas muito mais intensas em alguns meses. Qual leitura faz sentido?",
      "options": [
        {
          "id": "a",
          "text": "A estação menos chuvosa transforma o clima em semiárido",
          "feedback": "Confira a pista. As barras representam a precipitação e a linha representa a temperatura. Cada variável usa uma escala diferente."
        },
        {
          "id": "b",
          "text": "O clima equatorial é quente e úmido, com variação na quantidade de chuva",
          "feedback": "As barras representam a precipitação e a linha representa a temperatura. Cada variável usa uma escala diferente."
        },
        {
          "id": "c",
          "text": "A queda das barras indica queda equivalente da temperatura",
          "feedback": "Confira a pista. As barras representam a precipitação e a linha representa a temperatura. Cada variável usa uma escala diferente."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "As barras representam a precipitação e a linha representa a temperatura. Cada variável usa uma escala diferente.",
      "source": "Livro de Geografia · p. 32–35"
    },
    {
      "id": "geo15",
      "chapter": "Domínios e transições",
      "topic": "Domínios e transições",
      "kind": "conexao",
      "prompt": "Como uma floresta exuberante pode crescer sobre muitos solos de baixa fertilidade natural?",
      "options": [
        {
          "id": "a",
          "text": "Os rios alagam todas as árvores durante o ano inteiro",
          "feedback": "Confira a pista. A serapilheira participa da reciclagem de nutrientes. Remover a floresta também interrompe parte desse ciclo."
        },
        {
          "id": "b",
          "text": "A floresta dispensa nutrientes por receber muita chuva",
          "feedback": "Confira a pista. A serapilheira participa da reciclagem de nutrientes. Remover a floresta também interrompe parte desse ciclo."
        },
        {
          "id": "c",
          "text": "A decomposição de folhas e galhos devolve nutrientes ao sistema",
          "feedback": "A serapilheira participa da reciclagem de nutrientes. Remover a floresta também interrompe parte desse ciclo."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "A serapilheira participa da reciclagem de nutrientes. Remover a floresta também interrompe parte desse ciclo.",
      "source": "Livro de Geografia · p. 32–35"
    },
    {
      "id": "geo16",
      "chapter": "Domínios e transições",
      "topic": "Domínios e transições",
      "kind": "conexao",
      "prompt": "Na sequência do local permanentemente alagado até a área que as cheias não atingem, quais matas aparecem no esquema do livro?",
      "options": [
        {
          "id": "a",
          "text": "Igapó, várzea e terra firme",
          "feedback": "No esquema, a várzea alaga durante as cheias e a terra firme fica acima de seu nível."
        },
        {
          "id": "b",
          "text": "Várzea, terra firme e igapó",
          "feedback": "Confira a pista. No esquema, a várzea alaga durante as cheias e a terra firme fica acima de seu nível."
        },
        {
          "id": "c",
          "text": "Terra firme, igapó e várzea",
          "feedback": "Confira a pista. No esquema, a várzea alaga durante as cheias e a terra firme fica acima de seu nível."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "No esquema, a várzea alaga durante as cheias e a terra firme fica acima de seu nível.",
      "source": "Livro de Geografia · p. 32–35"
    },
    {
      "id": "geo17",
      "chapter": "Domínios e transições",
      "topic": "Domínios e transições",
      "kind": "conexao",
      "prompt": "No inverno seco do Brasil central, como raízes profundas ajudam muitas árvores do Cerrado?",
      "options": [
        {
          "id": "a",
          "text": "Transformam os solos ácidos em solos alcalinos",
          "feedback": "Confira a pista. É uma adaptação à estiagem. O Cerrado tem também campos com gramíneas e matas ao longo de cursos d’água."
        },
        {
          "id": "b",
          "text": "Alcançam água em camadas mais profundas",
          "feedback": "É uma adaptação à estiagem. O Cerrado tem também campos com gramíneas e matas ao longo de cursos d’água."
        },
        {
          "id": "c",
          "text": "Captam água diretamente das nuvens",
          "feedback": "Confira a pista. É uma adaptação à estiagem. O Cerrado tem também campos com gramíneas e matas ao longo de cursos d’água."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "É uma adaptação à estiagem. O Cerrado tem também campos com gramíneas e matas ao longo de cursos d’água.",
      "source": "Livro de Geografia · p. 36–41"
    },
    {
      "id": "geo18",
      "chapter": "Domínios e transições",
      "topic": "Domínios e transições",
      "kind": "conexao",
      "prompt": "Qual sequência vai de uma paisagem mais aberta para outra de copas que se tocam no Cerrado?",
      "options": [
        {
          "id": "a",
          "text": "Cerradão, campo cerrado, campo sujo, campo limpo",
          "feedback": "Confira a pista. No campo limpo predominam gramíneas. A participação de arbustos e árvores aumenta até o cerradão."
        },
        {
          "id": "b",
          "text": "Campo sujo, cerradão, campo limpo, campo cerrado",
          "feedback": "Confira a pista. No campo limpo predominam gramíneas. A participação de arbustos e árvores aumenta até o cerradão."
        },
        {
          "id": "c",
          "text": "Campo limpo, campo sujo, campo cerrado, cerradão",
          "feedback": "No campo limpo predominam gramíneas. A participação de arbustos e árvores aumenta até o cerradão."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "No campo limpo predominam gramíneas. A participação de arbustos e árvores aumenta até o cerradão.",
      "source": "Livro de Geografia · p. 36–41"
    },
    {
      "id": "geo19",
      "chapter": "Domínios e transições",
      "topic": "Domínios e transições",
      "kind": "conexao",
      "prompt": "Em Goiás, aplica-se calcário a um solo agrícola ácido. Que mudança se busca?",
      "options": [
        {
          "id": "a",
          "text": "Reduzir a acidez pela calagem",
          "feedback": "A calagem eleva o pH. A expansão de lavouras sobre a vegetação nativa pode trazer perdas ambientais."
        },
        {
          "id": "b",
          "text": "Aumentar a acidez pela irrigação",
          "feedback": "Confira a pista. A calagem eleva o pH. A expansão de lavouras sobre a vegetação nativa pode trazer perdas ambientais."
        },
        {
          "id": "c",
          "text": "Criar uma camada de serapilheira pela queima",
          "feedback": "Confira a pista. A calagem eleva o pH. A expansão de lavouras sobre a vegetação nativa pode trazer perdas ambientais."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "A calagem eleva o pH. A expansão de lavouras sobre a vegetação nativa pode trazer perdas ambientais.",
      "source": "Livro de Geografia · p. 36–41"
    },
    {
      "id": "geo20",
      "chapter": "Domínios e transições",
      "topic": "Domínios e transições",
      "kind": "conexao",
      "prompt": "Na Serra da Bocaina, morros arredondados lembram meias-laranjas. Qual combinação explica a paisagem?",
      "options": [
        {
          "id": "a",
          "text": "Caatingas e vegetação do semiárido",
          "feedback": "Confira a pista. Os Mares de Morros se destacam pelas vertentes arredondadas, em grande parte na porção oriental do país."
        },
        {
          "id": "b",
          "text": "Mares de Morros e cobertura original de Mata Atlântica",
          "feedback": "Os Mares de Morros se destacam pelas vertentes arredondadas, em grande parte na porção oriental do país."
        },
        {
          "id": "c",
          "text": "Pradarias e campos sobre coxilhas",
          "feedback": "Confira a pista. Os Mares de Morros se destacam pelas vertentes arredondadas, em grande parte na porção oriental do país."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "Os Mares de Morros se destacam pelas vertentes arredondadas, em grande parte na porção oriental do país.",
      "source": "Livro de Geografia · p. 36–41"
    },
    {
      "id": "geo21",
      "chapter": "Domínios e transições",
      "topic": "Domínios e transições",
      "kind": "conexao",
      "prompt": "Após chuvas intensas, que encosta tende a apresentar maior risco de deslizamento?",
      "options": [
        {
          "id": "a",
          "text": "Uma planície sem declive coberta por gramíneas",
          "feedback": "Confira a pista. A chuva pode saturar o solo. Cortes e retirada da cobertura vegetal agravam a instabilidade de encostas inclinadas."
        },
        {
          "id": "b",
          "text": "Um terraço plano e bem drenado",
          "feedback": "Confira a pista. A chuva pode saturar o solo. Cortes e retirada da cobertura vegetal agravam a instabilidade de encostas inclinadas."
        },
        {
          "id": "c",
          "text": "Uma vertente íngreme com solo exposto e cortes para construções",
          "feedback": "A chuva pode saturar o solo. Cortes e retirada da cobertura vegetal agravam a instabilidade de encostas inclinadas."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "A chuva pode saturar o solo. Cortes e retirada da cobertura vegetal agravam a instabilidade de encostas inclinadas.",
      "source": "Livro de Geografia · p. 36–41"
    },
    {
      "id": "geo22",
      "chapter": "Domínios e transições",
      "topic": "Domínios e transições",
      "kind": "conexao",
      "prompt": "No mesmo lugar do Sertão, árvores ficam sem folhas na seca e verdes após as chuvas. O que explica a mudança?",
      "options": [
        {
          "id": "a",
          "text": "A perda de folhas reduz a perda de água na estiagem",
          "feedback": "Muitas plantas da Caatinga perdem folhas na seca e voltam a produzi-las quando a água está disponível."
        },
        {
          "id": "b",
          "text": "As plantas são substituídas por outra espécie todos os anos",
          "feedback": "Confira a pista. Muitas plantas da Caatinga perdem folhas na seca e voltam a produzi-las quando a água está disponível."
        },
        {
          "id": "c",
          "text": "O clima alterna entre equatorial e polar",
          "feedback": "Confira a pista. Muitas plantas da Caatinga perdem folhas na seca e voltam a produzi-las quando a água está disponível."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "Muitas plantas da Caatinga perdem folhas na seca e voltam a produzi-las quando a água está disponível.",
      "source": "Livro de Geografia · p. 42–46"
    },
    {
      "id": "geo23",
      "chapter": "Domínios e transições",
      "topic": "Domínios e transições",
      "kind": "conexao",
      "prompt": "Um riacho deixa de correr na estiagem, enquanto o São Francisco continua correndo. Como classificá-los?",
      "options": [
        {
          "id": "a",
          "text": "Dois rios perenes, pois ambos têm leito",
          "feedback": "Confira a pista. Intermitente descreve o curso que seca em certos períodos. Um rio perene mantém fluxo ao longo do ano."
        },
        {
          "id": "b",
          "text": "Intermitente e perene, respectivamente",
          "feedback": "Intermitente descreve o curso que seca em certos períodos. Um rio perene mantém fluxo ao longo do ano."
        },
        {
          "id": "c",
          "text": "Perene e intermitente, respectivamente",
          "feedback": "Confira a pista. Intermitente descreve o curso que seca em certos períodos. Um rio perene mantém fluxo ao longo do ano."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "Intermitente descreve o curso que seca em certos períodos. Um rio perene mantém fluxo ao longo do ano.",
      "source": "Livro de Geografia · p. 42–46"
    },
    {
      "id": "geo24",
      "chapter": "Domínios e transições",
      "topic": "Domínios e transições",
      "kind": "conexao",
      "prompt": "Qual paisagem combina com áreas elevadas do Sul, chuva ao longo do ano e inverno mais frio?",
      "options": [
        {
          "id": "a",
          "text": "Planície equatorial com igapós",
          "feedback": "Confira a pista. A Mata de Araucárias está associada aos planaltos de clima subtropical no Sul."
        },
        {
          "id": "b",
          "text": "Sertão com cactos e rios intermitentes",
          "feedback": "Confira a pista. A Mata de Araucárias está associada aos planaltos de clima subtropical no Sul."
        },
        {
          "id": "c",
          "text": "Planalto com araucárias de folhas em forma de agulha",
          "feedback": "A Mata de Araucárias está associada aos planaltos de clima subtropical no Sul."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "A Mata de Araucárias está associada aos planaltos de clima subtropical no Sul.",
      "source": "Livro de Geografia · p. 42–46"
    },
    {
      "id": "geo25",
      "chapter": "Domínios e transições",
      "topic": "Domínios e transições",
      "kind": "conexao",
      "prompt": "Nos campos gaúchos, o que são coxilhas e como se relacionam com a pecuária?",
      "options": [
        {
          "id": "a",
          "text": "Ondulações suaves cobertas por vegetação campestre que serve de pastagem",
          "feedback": "Nas Pradarias predominam campos herbáceos. O pisoteio excessivo pode compactar o solo."
        },
        {
          "id": "b",
          "text": "Encostas íngremes cobertas por floresta equatorial",
          "feedback": "Confira a pista. Nas Pradarias predominam campos herbáceos. O pisoteio excessivo pode compactar o solo."
        },
        {
          "id": "c",
          "text": "Chapadas áridas que dispensam cobertura vegetal",
          "feedback": "Confira a pista. Nas Pradarias predominam campos herbáceos. O pisoteio excessivo pode compactar o solo."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "Nas Pradarias predominam campos herbáceos. O pisoteio excessivo pode compactar o solo.",
      "source": "Livro de Geografia · p. 42–46"
    },
    {
      "id": "geo26",
      "chapter": "Domínios e transições",
      "topic": "Domínios e transições",
      "kind": "conexao",
      "prompt": "Que associação diferencia dois processos de degradação discutidos no livro?",
      "options": [
        {
          "id": "a",
          "text": "Arenização e desertificação são nomes para qualquer estiagem",
          "feedback": "Confira a pista. Na arenização há exposição e movimentação de areia. A desertificação envolve degradação da terra em regiões secas."
        },
        {
          "id": "b",
          "text": "Arenização em campos gaúchos e desertificação em áreas semiáridas",
          "feedback": "Na arenização há exposição e movimentação de areia. A desertificação envolve degradação da terra em regiões secas."
        },
        {
          "id": "c",
          "text": "Desertificação em igapós e arenização em geleiras",
          "feedback": "Confira a pista. Na arenização há exposição e movimentação de areia. A desertificação envolve degradação da terra em regiões secas."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "Na arenização há exposição e movimentação de areia. A desertificação envolve degradação da terra em regiões secas.",
      "source": "Livro de Geografia · p. 42–46"
    },
    {
      "id": "geo27",
      "chapter": "Domínios e transições",
      "topic": "Domínios e transições",
      "kind": "conexao",
      "prompt": "Por que o Pantanal aparece como faixa de transição e alaga sazonalmente?",
      "options": [
        {
          "id": "a",
          "text": "É um planalto isolado onde a neve derrete no verão",
          "feedback": "Confira a pista. A paisagem forma um mosaico. O relevo baixo e a dinâmica das chuvas e rios favorecem o espalhamento das águas."
        },
        {
          "id": "b",
          "text": "É uma floresta uniforme sobre escarpas muito inclinadas",
          "feedback": "Confira a pista. A paisagem forma um mosaico. O relevo baixo e a dinâmica das chuvas e rios favorecem o espalhamento das águas."
        },
        {
          "id": "c",
          "text": "Reúne traços de diferentes domínios numa planície da bacia do Paraguai",
          "feedback": "A paisagem forma um mosaico. O relevo baixo e a dinâmica das chuvas e rios favorecem o espalhamento das águas."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "A paisagem forma um mosaico. O relevo baixo e a dinâmica das chuvas e rios favorecem o espalhamento das águas.",
      "source": "Livro de Geografia · p. 42–46"
    },
    {
      "id": "geo28",
      "chapter": "Formação da população",
      "topic": "Formação da população",
      "kind": "conexao",
      "prompt": "Por que é incorreto falar em uma única cultura indígena no Brasil de 1500?",
      "options": [
        {
          "id": "a",
          "text": "Havia numerosos povos com línguas, costumes e territórios próprios",
          "feedback": "Os povos originários já eram diversos. Doenças introduzidas, violência e escravização provocaram fortes perdas populacionais."
        },
        {
          "id": "b",
          "text": "Todas as línguas surgiram só depois da chegada portuguesa",
          "feedback": "Confira a pista. Os povos originários já eram diversos. Doenças introduzidas, violência e escravização provocaram fortes perdas populacionais."
        },
        {
          "id": "c",
          "text": "Os povos indígenas chegaram com as caravelas",
          "feedback": "Confira a pista. Os povos originários já eram diversos. Doenças introduzidas, violência e escravização provocaram fortes perdas populacionais."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "Os povos originários já eram diversos. Doenças introduzidas, violência e escravização provocaram fortes perdas populacionais.",
      "source": "Livro de Geografia · p. 54–56"
    },
    {
      "id": "geo29",
      "chapter": "Formação da população",
      "topic": "Formação da população",
      "kind": "conexao",
      "prompt": "Que papel tiveram os quilombos na história da população brasileira?",
      "options": [
        {
          "id": "a",
          "text": "Foram criados exclusivamente para receber imigrantes europeus",
          "feedback": "Confira a pista. Palmares é um exemplo histórico. Comunidades quilombolas preservam vínculos territoriais e culturais até hoje."
        },
        {
          "id": "b",
          "text": "Foram espaços de resistência, organização e autonomia",
          "feedback": "Palmares é um exemplo histórico. Comunidades quilombolas preservam vínculos territoriais e culturais até hoje."
        },
        {
          "id": "c",
          "text": "Foram postos coloniais destinados ao comércio de pessoas",
          "feedback": "Confira a pista. Palmares é um exemplo histórico. Comunidades quilombolas preservam vínculos territoriais e culturais até hoje."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "Palmares é um exemplo histórico. Comunidades quilombolas preservam vínculos territoriais e culturais até hoje.",
      "source": "Livro de Geografia · p. 54–56"
    },
    {
      "id": "geo30",
      "chapter": "Formação da população",
      "topic": "Formação da população",
      "kind": "conexao",
      "prompt": "Por que a vinda de africanos escravizados e a imigração de famílias japonesas devem ser distinguidas?",
      "options": [
        {
          "id": "a",
          "text": "Ambos os deslocamentos foram contratos voluntários de emprego",
          "feedback": "Confira a pista. Diferentes grupos contribuíram para a formação do Brasil em condições históricas muito distintas."
        },
        {
          "id": "b",
          "text": "Todos os migrantes pertenciam a um único povo e língua",
          "feedback": "Confira a pista. Diferentes grupos contribuíram para a formação do Brasil em condições históricas muito distintas."
        },
        {
          "id": "c",
          "text": "O tráfico escravista envolveu captura, coerção e perda de liberdade",
          "feedback": "Diferentes grupos contribuíram para a formação do Brasil em condições históricas muito distintas."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "Diferentes grupos contribuíram para a formação do Brasil em condições históricas muito distintas.",
      "source": "Livro de Geografia · p. 54–56"
    },
    {
      "id": "geo31",
      "chapter": "Formação da população",
      "topic": "Formação da população",
      "kind": "conexao",
      "prompt": "O que aproxima ribeirinhos, quebradeiras de coco-babaçu e outros povos tradicionais?",
      "options": [
        {
          "id": "a",
          "text": "Saberes transmitidos entre gerações e vínculos com territórios e recursos locais",
          "feedback": "Os modos de vida variam. A transmissão de conhecimentos e as formas próprias de usar o território ajudam a caracterizar essas comunidades."
        },
        {
          "id": "b",
          "text": "Uso obrigatório de uma única língua",
          "feedback": "Confira a pista. Os modos de vida variam. A transmissão de conhecimentos e as formas próprias de usar o território ajudam a caracterizar essas comunidades."
        },
        {
          "id": "c",
          "text": "Abandono de toda atividade econômica",
          "feedback": "Confira a pista. Os modos de vida variam. A transmissão de conhecimentos e as formas próprias de usar o território ajudam a caracterizar essas comunidades."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "Os modos de vida variam. A transmissão de conhecimentos e as formas próprias de usar o território ajudam a caracterizar essas comunidades.",
      "source": "Livro de Geografia · p. 54–56"
    },
    {
      "id": "geo32",
      "chapter": "Demografia e cartografia",
      "topic": "Demografia e cartografia",
      "kind": "calculo",
      "prompt": "Um município tem 36 mil habitantes em 300 km². Qual é a densidade demográfica?",
      "options": [
        {
          "id": "a",
          "text": "10.800 hab./km²",
          "feedback": "Confira a pista. Divida 36.000 por 300. A unidade indica quantos habitantes há, em média, por quilômetro quadrado."
        },
        {
          "id": "b",
          "text": "120 hab./km²",
          "feedback": "Divida 36.000 por 300. A unidade indica quantos habitantes há, em média, por quilômetro quadrado."
        },
        {
          "id": "c",
          "text": "12 hab./km²",
          "feedback": "Confira a pista. Divida 36.000 por 300. A unidade indica quantos habitantes há, em média, por quilômetro quadrado."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "Divida 36.000 por 300. A unidade indica quantos habitantes há, em média, por quilômetro quadrado.",
      "source": "Livro de Geografia · p. 57–58"
    },
    {
      "id": "geo33",
      "chapter": "Demografia e cartografia",
      "topic": "Demografia e cartografia",
      "kind": "conexao",
      "prompt": "A tem 1 milhão de pessoas em 100 mil km². B tem 100 mil pessoas em mil km². Como compará-los?",
      "options": [
        {
          "id": "a",
          "text": "A é o mais populoso e o mais densamente povoado",
          "feedback": "Confira a pista. A tem 10 hab./km² e B tem 100 hab./km². O total de moradores e a densidade respondem a perguntas diferentes."
        },
        {
          "id": "b",
          "text": "B é o mais populoso e o menos povoado",
          "feedback": "Confira a pista. A tem 10 hab./km² e B tem 100 hab./km². O total de moradores e a densidade respondem a perguntas diferentes."
        },
        {
          "id": "c",
          "text": "A é mais populoso e B é mais densamente povoado",
          "feedback": "A tem 10 hab./km² e B tem 100 hab./km². O total de moradores e a densidade respondem a perguntas diferentes."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "A tem 10 hab./km² e B tem 100 hab./km². O total de moradores e a densidade respondem a perguntas diferentes.",
      "source": "Livro de Geografia · p. 57–58"
    },
    {
      "id": "geo34",
      "chapter": "Demografia e cartografia",
      "topic": "Demografia e cartografia",
      "kind": "conexao",
      "prompt": "Uma cidade registrou 500 nascimentos, 200 mortes, 100 chegadas e 150 saídas. Quanto variou a população?",
      "options": [
        {
          "id": "a",
          "text": "Aumentou 250 pessoas",
          "feedback": "O saldo natural foi +300 e o migratório foi −50. A soma é +250."
        },
        {
          "id": "b",
          "text": "Aumentou 350 pessoas",
          "feedback": "Confira a pista. O saldo natural foi +300 e o migratório foi −50. A soma é +250."
        },
        {
          "id": "c",
          "text": "Diminuiu 50 pessoas",
          "feedback": "Confira a pista. O saldo natural foi +300 e o migratório foi −50. A soma é +250."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "O saldo natural foi +300 e o migratório foi −50. A soma é +250.",
      "source": "Livro de Geografia · p. 57–58"
    },
    {
      "id": "geo35",
      "chapter": "Demografia e cartografia",
      "topic": "Demografia e cartografia",
      "kind": "conexao",
      "prompt": "O livro traz um gráfico dos censos até 2022 e outro com projeções para 2100. Qual diferença importa?",
      "options": [
        {
          "id": "a",
          "text": "A projeção assegura exatamente o que vai ocorrer",
          "feedback": "Confira a pista. Uma projeção depende de hipóteses. O censo coleta dados sobre a população residente e orienta políticas públicas."
        },
        {
          "id": "b",
          "text": "O primeiro apresenta contagens históricas e o segundo, estimativas futuras",
          "feedback": "Uma projeção depende de hipóteses. O censo coleta dados sobre a população residente e orienta políticas públicas."
        },
        {
          "id": "c",
          "text": "Ambos são contagens já feitas pelo censo",
          "feedback": "Confira a pista. Uma projeção depende de hipóteses. O censo coleta dados sobre a população residente e orienta políticas públicas."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "Uma projeção depende de hipóteses. O censo coleta dados sobre a população residente e orienta políticas públicas.",
      "source": "Livro de Geografia · p. 57–58"
    },
    {
      "id": "geo36",
      "chapter": "Demografia e cartografia",
      "topic": "Demografia e cartografia",
      "kind": "conexao",
      "prompt": "Num mapa de cidades, a legenda indica círculos proporcionais ao número de moradores. O maior círculo indica o quê?",
      "options": [
        {
          "id": "a",
          "text": "Maior extensão territorial",
          "feedback": "Confira a pista. O significado vem da legenda. Nesse mapa, o símbolo representa a quantidade de pessoas da cidade."
        },
        {
          "id": "b",
          "text": "Maior densidade por quilômetro quadrado",
          "feedback": "Confira a pista. O significado vem da legenda. Nesse mapa, o símbolo representa a quantidade de pessoas da cidade."
        },
        {
          "id": "c",
          "text": "Maior população absoluta",
          "feedback": "O significado vem da legenda. Nesse mapa, o símbolo representa a quantidade de pessoas da cidade."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "O significado vem da legenda. Nesse mapa, o símbolo representa a quantidade de pessoas da cidade.",
      "source": "Livro de Geografia · p. 62–65"
    },
    {
      "id": "geo37",
      "chapter": "Demografia e cartografia",
      "topic": "Demografia e cartografia",
      "kind": "conexao",
      "prompt": "Na tabela do livro, Norte tem 4,8 hab./km² e Sudeste, 95,8. Qual conclusão é válida?",
      "options": [
        {
          "id": "a",
          "text": "Em média, a densidade do Sudeste é cerca de 20 vezes a do Norte",
          "feedback": "95,8 dividido por 4,8 é aproximadamente 20. Médias regionais não descrevem cada município."
        },
        {
          "id": "b",
          "text": "Toda cidade do Sudeste é 20 vezes maior que qualquer cidade do Norte",
          "feedback": "Confira a pista. 95,8 dividido por 4,8 é aproximadamente 20. Médias regionais não descrevem cada município."
        },
        {
          "id": "c",
          "text": "O Norte tem exatamente 20 vezes menos habitantes no total",
          "feedback": "Confira a pista. 95,8 dividido por 4,8 é aproximadamente 20. Médias regionais não descrevem cada município."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "95,8 dividido por 4,8 é aproximadamente 20. Médias regionais não descrevem cada município.",
      "source": "Livro de Geografia · p. 62–65"
    },
    {
      "id": "geo38",
      "chapter": "Demografia e cartografia",
      "topic": "Demografia e cartografia",
      "kind": "conexao",
      "prompt": "O mapa de 2022 destaca uma faixa de 150 km do litoral com cerca de 55% da população. Qual processo ajuda a explicar isso?",
      "options": [
        {
          "id": "a",
          "text": "A população se distribui igualmente por todo o território",
          "feedback": "Confira a pista. A ocupação colonial costeira influenciou a rede urbana. Transportes, indústria e serviços reforçaram concentrações posteriores."
        },
        {
          "id": "b",
          "text": "Portos e cidades surgiram cedo no litoral e atraíram infraestrutura e atividades",
          "feedback": "A ocupação colonial costeira influenciou a rede urbana. Transportes, indústria e serviços reforçaram concentrações posteriores."
        },
        {
          "id": "c",
          "text": "As capitais brasileiras ficam todas à beira-mar",
          "feedback": "Confira a pista. A ocupação colonial costeira influenciou a rede urbana. Transportes, indústria e serviços reforçaram concentrações posteriores."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "A ocupação colonial costeira influenciou a rede urbana. Transportes, indústria e serviços reforçaram concentrações posteriores.",
      "source": "Livro de Geografia · p. 62–65"
    },
    {
      "id": "geo39",
      "chapter": "Demografia e cartografia",
      "topic": "Demografia e cartografia",
      "kind": "conexao",
      "prompt": "Por que duas regiões com totais de moradores parecidos podem ter densidades diferentes?",
      "options": [
        {
          "id": "a",
          "text": "A região de área maior sempre terá mais cidades",
          "feedback": "Confira a pista. Densidade depende do total de habitantes e da área. Florestas, grandes propriedades e a história da ocupação ajudam a entender diferenças espaciais."
        },
        {
          "id": "b",
          "text": "O total de moradores determina sozinho a densidade",
          "feedback": "Confira a pista. Densidade depende do total de habitantes e da área. Florestas, grandes propriedades e a história da ocupação ajudam a entender diferenças espaciais."
        },
        {
          "id": "c",
          "text": "A região de área maior terá menor densidade se os totais forem iguais",
          "feedback": "Densidade depende do total de habitantes e da área. Florestas, grandes propriedades e a história da ocupação ajudam a entender diferenças espaciais."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "Densidade depende do total de habitantes e da área. Florestas, grandes propriedades e a história da ocupação ajudam a entender diferenças espaciais.",
      "source": "Livro de Geografia · p. 62–65"
    }
  ]
};

export const geoCapitais: StudyModule = {
  "id": "GeoEstadosCapitais",
  "subject": "Geografia",
  "subjectId": "geografia",
  "collection": "Especial · Brasil",
  "period": "7º ano",
  "title": "Estados e capitais do Brasil",
  "subtitle": "As cinco regiões brasileiras",
  "description": "27 desafios para identificar as capitais dos 26 estados e a capital federal.",
  "chapterCount": 5,
  "reviewFacts": [
    "Brasília é a capital federal e fica no Distrito Federal.",
    "Norte · AC — Rio Branco, AP — Macapá, AM — Manaus, PA — Belém, RO — Porto Velho, RR — Boa Vista, TO — Palmas",
    "Nordeste · AL — Maceió, BA — Salvador, CE — Fortaleza, MA — São Luís, PB — João Pessoa, PE — Recife, PI — Teresina, RN — Natal, SE — Aracaju",
    "Centro-Oeste · DF — Brasília, GO — Goiânia, MT — Cuiabá, MS — Campo Grande",
    "Sudeste · ES — Vitória, MG — Belo Horizonte, RJ — Rio de Janeiro, SP — São Paulo",
    "Sul · PR — Curitiba, RS — Porto Alegre, SC — Florianópolis"
  ],
  "questions": [
    {
      "id": "uf01",
      "chapter": "Norte",
      "topic": "Norte",
      "kind": "conexao",
      "prompt": "Qual é a capital de Acre (AC)?",
      "options": [
        {
          "id": "a",
          "text": "Rio Branco",
          "feedback": "Rio Branco é a capital de Acre. A unidade pertence à região Norte."
        },
        {
          "id": "b",
          "text": "Macapá",
          "feedback": "Confira a pista. Rio Branco é a capital de Acre. A unidade pertence à região Norte."
        },
        {
          "id": "c",
          "text": "Manaus",
          "feedback": "Confira a pista. Rio Branco é a capital de Acre. A unidade pertence à região Norte."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "Rio Branco é a capital de Acre. A unidade pertence à região Norte.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf02",
      "chapter": "Norte",
      "topic": "Norte",
      "kind": "conexao",
      "prompt": "Qual é a capital de Amapá (AP)?",
      "options": [
        {
          "id": "a",
          "text": "Belém",
          "feedback": "Confira a pista. Macapá é a capital de Amapá. A unidade pertence à região Norte."
        },
        {
          "id": "b",
          "text": "Macapá",
          "feedback": "Macapá é a capital de Amapá. A unidade pertence à região Norte."
        },
        {
          "id": "c",
          "text": "Manaus",
          "feedback": "Confira a pista. Macapá é a capital de Amapá. A unidade pertence à região Norte."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "Macapá é a capital de Amapá. A unidade pertence à região Norte.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf03",
      "chapter": "Norte",
      "topic": "Norte",
      "kind": "conexao",
      "prompt": "Qual é a capital de Amazonas (AM)?",
      "options": [
        {
          "id": "a",
          "text": "Belém",
          "feedback": "Confira a pista. Manaus é a capital de Amazonas. A unidade pertence à região Norte."
        },
        {
          "id": "b",
          "text": "Porto Velho",
          "feedback": "Confira a pista. Manaus é a capital de Amazonas. A unidade pertence à região Norte."
        },
        {
          "id": "c",
          "text": "Manaus",
          "feedback": "Manaus é a capital de Amazonas. A unidade pertence à região Norte."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "Manaus é a capital de Amazonas. A unidade pertence à região Norte.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf04",
      "chapter": "Norte",
      "topic": "Norte",
      "kind": "conexao",
      "prompt": "Qual é a capital de Pará (PA)?",
      "options": [
        {
          "id": "a",
          "text": "Belém",
          "feedback": "Belém é a capital de Pará. A unidade pertence à região Norte."
        },
        {
          "id": "b",
          "text": "Porto Velho",
          "feedback": "Confira a pista. Belém é a capital de Pará. A unidade pertence à região Norte."
        },
        {
          "id": "c",
          "text": "Boa Vista",
          "feedback": "Confira a pista. Belém é a capital de Pará. A unidade pertence à região Norte."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "Belém é a capital de Pará. A unidade pertence à região Norte.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf05",
      "chapter": "Norte",
      "topic": "Norte",
      "kind": "conexao",
      "prompt": "Qual é a capital de Rondônia (RO)?",
      "options": [
        {
          "id": "a",
          "text": "Palmas",
          "feedback": "Confira a pista. Porto Velho é a capital de Rondônia. A unidade pertence à região Norte."
        },
        {
          "id": "b",
          "text": "Porto Velho",
          "feedback": "Porto Velho é a capital de Rondônia. A unidade pertence à região Norte."
        },
        {
          "id": "c",
          "text": "Boa Vista",
          "feedback": "Confira a pista. Porto Velho é a capital de Rondônia. A unidade pertence à região Norte."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "Porto Velho é a capital de Rondônia. A unidade pertence à região Norte.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf06",
      "chapter": "Norte",
      "topic": "Norte",
      "kind": "conexao",
      "prompt": "Qual é a capital de Roraima (RR)?",
      "options": [
        {
          "id": "a",
          "text": "Palmas",
          "feedback": "Confira a pista. Boa Vista é a capital de Roraima. A unidade pertence à região Norte."
        },
        {
          "id": "b",
          "text": "Rio Branco",
          "feedback": "Confira a pista. Boa Vista é a capital de Roraima. A unidade pertence à região Norte."
        },
        {
          "id": "c",
          "text": "Boa Vista",
          "feedback": "Boa Vista é a capital de Roraima. A unidade pertence à região Norte."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "Boa Vista é a capital de Roraima. A unidade pertence à região Norte.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf07",
      "chapter": "Norte",
      "topic": "Norte",
      "kind": "conexao",
      "prompt": "Qual é a capital de Tocantins (TO)?",
      "options": [
        {
          "id": "a",
          "text": "Palmas",
          "feedback": "Palmas é a capital de Tocantins. A unidade pertence à região Norte."
        },
        {
          "id": "b",
          "text": "Rio Branco",
          "feedback": "Confira a pista. Palmas é a capital de Tocantins. A unidade pertence à região Norte."
        },
        {
          "id": "c",
          "text": "Macapá",
          "feedback": "Confira a pista. Palmas é a capital de Tocantins. A unidade pertence à região Norte."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "Palmas é a capital de Tocantins. A unidade pertence à região Norte.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf08",
      "chapter": "Nordeste",
      "topic": "Nordeste",
      "kind": "conexao",
      "prompt": "Qual é a capital de Alagoas (AL)?",
      "options": [
        {
          "id": "a",
          "text": "Salvador",
          "feedback": "Confira a pista. Maceió é a capital de Alagoas. A unidade pertence à região Nordeste."
        },
        {
          "id": "b",
          "text": "Maceió",
          "feedback": "Maceió é a capital de Alagoas. A unidade pertence à região Nordeste."
        },
        {
          "id": "c",
          "text": "Aracaju",
          "feedback": "Confira a pista. Maceió é a capital de Alagoas. A unidade pertence à região Nordeste."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "Maceió é a capital de Alagoas. A unidade pertence à região Nordeste.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf09",
      "chapter": "Nordeste",
      "topic": "Nordeste",
      "kind": "conexao",
      "prompt": "Qual é a capital de Bahia (BA)?",
      "options": [
        {
          "id": "a",
          "text": "Maceió",
          "feedback": "Confira a pista. Salvador é a capital de Bahia. A unidade pertence à região Nordeste."
        },
        {
          "id": "b",
          "text": "Fortaleza",
          "feedback": "Confira a pista. Salvador é a capital de Bahia. A unidade pertence à região Nordeste."
        },
        {
          "id": "c",
          "text": "Salvador",
          "feedback": "Salvador é a capital de Bahia. A unidade pertence à região Nordeste."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "Salvador é a capital de Bahia. A unidade pertence à região Nordeste.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf10",
      "chapter": "Nordeste",
      "topic": "Nordeste",
      "kind": "conexao",
      "prompt": "Qual é a capital de Ceará (CE)?",
      "options": [
        {
          "id": "a",
          "text": "Fortaleza",
          "feedback": "Fortaleza é a capital de Ceará. A unidade pertence à região Nordeste."
        },
        {
          "id": "b",
          "text": "Salvador",
          "feedback": "Confira a pista. Fortaleza é a capital de Ceará. A unidade pertence à região Nordeste."
        },
        {
          "id": "c",
          "text": "São Luís",
          "feedback": "Confira a pista. Fortaleza é a capital de Ceará. A unidade pertence à região Nordeste."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "Fortaleza é a capital de Ceará. A unidade pertence à região Nordeste.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf11",
      "chapter": "Nordeste",
      "topic": "Nordeste",
      "kind": "conexao",
      "prompt": "Qual é a capital de Maranhão (MA)?",
      "options": [
        {
          "id": "a",
          "text": "João Pessoa",
          "feedback": "Confira a pista. São Luís é a capital de Maranhão. A unidade pertence à região Nordeste."
        },
        {
          "id": "b",
          "text": "São Luís",
          "feedback": "São Luís é a capital de Maranhão. A unidade pertence à região Nordeste."
        },
        {
          "id": "c",
          "text": "Fortaleza",
          "feedback": "Confira a pista. São Luís é a capital de Maranhão. A unidade pertence à região Nordeste."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "São Luís é a capital de Maranhão. A unidade pertence à região Nordeste.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf12",
      "chapter": "Nordeste",
      "topic": "Nordeste",
      "kind": "conexao",
      "prompt": "Qual é a capital de Paraíba (PB)?",
      "options": [
        {
          "id": "a",
          "text": "São Luís",
          "feedback": "Confira a pista. João Pessoa é a capital de Paraíba. A unidade pertence à região Nordeste."
        },
        {
          "id": "b",
          "text": "Recife",
          "feedback": "Confira a pista. João Pessoa é a capital de Paraíba. A unidade pertence à região Nordeste."
        },
        {
          "id": "c",
          "text": "João Pessoa",
          "feedback": "João Pessoa é a capital de Paraíba. A unidade pertence à região Nordeste."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "João Pessoa é a capital de Paraíba. A unidade pertence à região Nordeste.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf13",
      "chapter": "Nordeste",
      "topic": "Nordeste",
      "kind": "conexao",
      "prompt": "Qual é a capital de Pernambuco (PE)?",
      "options": [
        {
          "id": "a",
          "text": "Recife",
          "feedback": "Recife é a capital de Pernambuco. A unidade pertence à região Nordeste."
        },
        {
          "id": "b",
          "text": "João Pessoa",
          "feedback": "Confira a pista. Recife é a capital de Pernambuco. A unidade pertence à região Nordeste."
        },
        {
          "id": "c",
          "text": "Teresina",
          "feedback": "Confira a pista. Recife é a capital de Pernambuco. A unidade pertence à região Nordeste."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "Recife é a capital de Pernambuco. A unidade pertence à região Nordeste.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf14",
      "chapter": "Nordeste",
      "topic": "Nordeste",
      "kind": "conexao",
      "prompt": "Qual é a capital de Piauí (PI)?",
      "options": [
        {
          "id": "a",
          "text": "Natal",
          "feedback": "Confira a pista. Teresina é a capital de Piauí. A unidade pertence à região Nordeste."
        },
        {
          "id": "b",
          "text": "Teresina",
          "feedback": "Teresina é a capital de Piauí. A unidade pertence à região Nordeste."
        },
        {
          "id": "c",
          "text": "Recife",
          "feedback": "Confira a pista. Teresina é a capital de Piauí. A unidade pertence à região Nordeste."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "Teresina é a capital de Piauí. A unidade pertence à região Nordeste.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf15",
      "chapter": "Nordeste",
      "topic": "Nordeste",
      "kind": "conexao",
      "prompt": "Qual é a capital de Rio Grande do Norte (RN)?",
      "options": [
        {
          "id": "a",
          "text": "Teresina",
          "feedback": "Confira a pista. Natal é a capital de Rio Grande do Norte. A unidade pertence à região Nordeste."
        },
        {
          "id": "b",
          "text": "Aracaju",
          "feedback": "Confira a pista. Natal é a capital de Rio Grande do Norte. A unidade pertence à região Nordeste."
        },
        {
          "id": "c",
          "text": "Natal",
          "feedback": "Natal é a capital de Rio Grande do Norte. A unidade pertence à região Nordeste."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "Natal é a capital de Rio Grande do Norte. A unidade pertence à região Nordeste.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf16",
      "chapter": "Nordeste",
      "topic": "Nordeste",
      "kind": "conexao",
      "prompt": "Qual é a capital de Sergipe (SE)?",
      "options": [
        {
          "id": "a",
          "text": "Aracaju",
          "feedback": "Aracaju é a capital de Sergipe. A unidade pertence à região Nordeste."
        },
        {
          "id": "b",
          "text": "Natal",
          "feedback": "Confira a pista. Aracaju é a capital de Sergipe. A unidade pertence à região Nordeste."
        },
        {
          "id": "c",
          "text": "Maceió",
          "feedback": "Confira a pista. Aracaju é a capital de Sergipe. A unidade pertence à região Nordeste."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "Aracaju é a capital de Sergipe. A unidade pertence à região Nordeste.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf17",
      "chapter": "Centro-Oeste",
      "topic": "Centro-Oeste",
      "kind": "conexao",
      "prompt": "Que cidade é a capital federal e fica no Distrito Federal?",
      "options": [
        {
          "id": "a",
          "text": "Campo Grande",
          "feedback": "Confira a pista. Brasília é a capital do Brasil e fica no Distrito Federal. A unidade pertence à região Centro-Oeste."
        },
        {
          "id": "b",
          "text": "Brasília",
          "feedback": "Brasília é a capital do Brasil e fica no Distrito Federal. A unidade pertence à região Centro-Oeste."
        },
        {
          "id": "c",
          "text": "Cuiabá",
          "feedback": "Confira a pista. Brasília é a capital do Brasil e fica no Distrito Federal. A unidade pertence à região Centro-Oeste."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "Brasília é a capital do Brasil e fica no Distrito Federal. A unidade pertence à região Centro-Oeste.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf18",
      "chapter": "Centro-Oeste",
      "topic": "Centro-Oeste",
      "kind": "conexao",
      "prompt": "Qual é a capital de Goiás (GO)?",
      "options": [
        {
          "id": "a",
          "text": "Campo Grande",
          "feedback": "Confira a pista. Goiânia é a capital de Goiás. A unidade pertence à região Centro-Oeste."
        },
        {
          "id": "b",
          "text": "Brasília",
          "feedback": "Confira a pista. Goiânia é a capital de Goiás. A unidade pertence à região Centro-Oeste."
        },
        {
          "id": "c",
          "text": "Goiânia",
          "feedback": "Goiânia é a capital de Goiás. A unidade pertence à região Centro-Oeste."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "Goiânia é a capital de Goiás. A unidade pertence à região Centro-Oeste.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf19",
      "chapter": "Centro-Oeste",
      "topic": "Centro-Oeste",
      "kind": "conexao",
      "prompt": "Qual é a capital de Mato Grosso (MT)?",
      "options": [
        {
          "id": "a",
          "text": "Cuiabá",
          "feedback": "Cuiabá é a capital de Mato Grosso. A unidade pertence à região Centro-Oeste."
        },
        {
          "id": "b",
          "text": "Brasília",
          "feedback": "Confira a pista. Cuiabá é a capital de Mato Grosso. A unidade pertence à região Centro-Oeste."
        },
        {
          "id": "c",
          "text": "Goiânia",
          "feedback": "Confira a pista. Cuiabá é a capital de Mato Grosso. A unidade pertence à região Centro-Oeste."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "Cuiabá é a capital de Mato Grosso. A unidade pertence à região Centro-Oeste.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf20",
      "chapter": "Centro-Oeste",
      "topic": "Centro-Oeste",
      "kind": "conexao",
      "prompt": "Qual é a capital de Mato Grosso do Sul (MS)?",
      "options": [
        {
          "id": "a",
          "text": "Cuiabá",
          "feedback": "Confira a pista. Campo Grande é a capital de Mato Grosso do Sul. A unidade pertence à região Centro-Oeste."
        },
        {
          "id": "b",
          "text": "Campo Grande",
          "feedback": "Campo Grande é a capital de Mato Grosso do Sul. A unidade pertence à região Centro-Oeste."
        },
        {
          "id": "c",
          "text": "Goiânia",
          "feedback": "Confira a pista. Campo Grande é a capital de Mato Grosso do Sul. A unidade pertence à região Centro-Oeste."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "Campo Grande é a capital de Mato Grosso do Sul. A unidade pertence à região Centro-Oeste.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf21",
      "chapter": "Sudeste",
      "topic": "Sudeste",
      "kind": "conexao",
      "prompt": "Qual é a capital de Espírito Santo (ES)?",
      "options": [
        {
          "id": "a",
          "text": "São Paulo",
          "feedback": "Confira a pista. Vitória é a capital de Espírito Santo. A unidade pertence à região Sudeste."
        },
        {
          "id": "b",
          "text": "Belo Horizonte",
          "feedback": "Confira a pista. Vitória é a capital de Espírito Santo. A unidade pertence à região Sudeste."
        },
        {
          "id": "c",
          "text": "Vitória",
          "feedback": "Vitória é a capital de Espírito Santo. A unidade pertence à região Sudeste."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "Vitória é a capital de Espírito Santo. A unidade pertence à região Sudeste.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf22",
      "chapter": "Sudeste",
      "topic": "Sudeste",
      "kind": "conexao",
      "prompt": "Qual é a capital de Minas Gerais (MG)?",
      "options": [
        {
          "id": "a",
          "text": "Belo Horizonte",
          "feedback": "Belo Horizonte é a capital de Minas Gerais. A unidade pertence à região Sudeste."
        },
        {
          "id": "b",
          "text": "Vitória",
          "feedback": "Confira a pista. Belo Horizonte é a capital de Minas Gerais. A unidade pertence à região Sudeste."
        },
        {
          "id": "c",
          "text": "Rio de Janeiro",
          "feedback": "Confira a pista. Belo Horizonte é a capital de Minas Gerais. A unidade pertence à região Sudeste."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "Belo Horizonte é a capital de Minas Gerais. A unidade pertence à região Sudeste.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf23",
      "chapter": "Sudeste",
      "topic": "Sudeste",
      "kind": "conexao",
      "prompt": "Qual é a capital de Rio de Janeiro (RJ)?",
      "options": [
        {
          "id": "a",
          "text": "São Paulo",
          "feedback": "Confira a pista. Rio de Janeiro é a capital de Rio de Janeiro. A unidade pertence à região Sudeste."
        },
        {
          "id": "b",
          "text": "Rio de Janeiro",
          "feedback": "Rio de Janeiro é a capital de Rio de Janeiro. A unidade pertence à região Sudeste."
        },
        {
          "id": "c",
          "text": "Belo Horizonte",
          "feedback": "Confira a pista. Rio de Janeiro é a capital de Rio de Janeiro. A unidade pertence à região Sudeste."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "Rio de Janeiro é a capital de Rio de Janeiro. A unidade pertence à região Sudeste.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf24",
      "chapter": "Sudeste",
      "topic": "Sudeste",
      "kind": "conexao",
      "prompt": "Qual é a capital de São Paulo (SP)?",
      "options": [
        {
          "id": "a",
          "text": "Rio de Janeiro",
          "feedback": "Confira a pista. São Paulo é a capital de São Paulo. A unidade pertence à região Sudeste."
        },
        {
          "id": "b",
          "text": "Vitória",
          "feedback": "Confira a pista. São Paulo é a capital de São Paulo. A unidade pertence à região Sudeste."
        },
        {
          "id": "c",
          "text": "São Paulo",
          "feedback": "São Paulo é a capital de São Paulo. A unidade pertence à região Sudeste."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "São Paulo é a capital de São Paulo. A unidade pertence à região Sudeste.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf25",
      "chapter": "Sul",
      "topic": "Sul",
      "kind": "conexao",
      "prompt": "Qual é a capital de Paraná (PR)?",
      "options": [
        {
          "id": "a",
          "text": "Curitiba",
          "feedback": "Curitiba é a capital de Paraná. A unidade pertence à região Sul."
        },
        {
          "id": "b",
          "text": "Porto Alegre",
          "feedback": "Confira a pista. Curitiba é a capital de Paraná. A unidade pertence à região Sul."
        },
        {
          "id": "c",
          "text": "Florianópolis",
          "feedback": "Confira a pista. Curitiba é a capital de Paraná. A unidade pertence à região Sul."
        }
      ],
      "correctOptionId": "a",
      "correctExplanation": "Curitiba é a capital de Paraná. A unidade pertence à região Sul.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf26",
      "chapter": "Sul",
      "topic": "Sul",
      "kind": "conexao",
      "prompt": "Qual é a capital de Rio Grande do Sul (RS)?",
      "options": [
        {
          "id": "a",
          "text": "Curitiba",
          "feedback": "Confira a pista. Porto Alegre é a capital de Rio Grande do Sul. A unidade pertence à região Sul."
        },
        {
          "id": "b",
          "text": "Porto Alegre",
          "feedback": "Porto Alegre é a capital de Rio Grande do Sul. A unidade pertence à região Sul."
        },
        {
          "id": "c",
          "text": "Florianópolis",
          "feedback": "Confira a pista. Porto Alegre é a capital de Rio Grande do Sul. A unidade pertence à região Sul."
        }
      ],
      "correctOptionId": "b",
      "correctExplanation": "Porto Alegre é a capital de Rio Grande do Sul. A unidade pertence à região Sul.",
      "source": "Livro de Geografia · p. 23"
    },
    {
      "id": "uf27",
      "chapter": "Sul",
      "topic": "Sul",
      "kind": "conexao",
      "prompt": "Qual é a capital de Santa Catarina (SC)?",
      "options": [
        {
          "id": "a",
          "text": "Curitiba",
          "feedback": "Confira a pista. Florianópolis é a capital de Santa Catarina. A unidade pertence à região Sul."
        },
        {
          "id": "b",
          "text": "Porto Alegre",
          "feedback": "Confira a pista. Florianópolis é a capital de Santa Catarina. A unidade pertence à região Sul."
        },
        {
          "id": "c",
          "text": "Florianópolis",
          "feedback": "Florianópolis é a capital de Santa Catarina. A unidade pertence à região Sul."
        }
      ],
      "correctOptionId": "c",
      "correctExplanation": "Florianópolis é a capital de Santa Catarina. A unidade pertence à região Sul.",
      "source": "Livro de Geografia · p. 23"
    }
  ]
};
