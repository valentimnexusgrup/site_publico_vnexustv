// Textos do protótipo (docs/referencias/VNEXUS-PLAY-catalogo-virtual.html), no formato da rota /api/publico/site.
// São o valor padrão de cada campo: usados quando a rota falha ou quando o campo vem vazio.
// Termos e Privacidade: rascunho — revisar com o Eliel.
import type { Conteudo } from "@/conteudo/tipos";

export const PADRAO: Conteudo = {
  "atualizado_em": null,
  "seo": {
    "titulo": "VNEXUS TV — Sua lista IPTV em todas as telas",
    "descricao": "TV Box, Fire Stick, Android TV, celular e Smart TV. Guia de programação, filmes e séries organizados e um player rápido. Você traz a sua lista, o VNEXUS TV faz o resto."
  },
  "contato": {
    "whatsapp": "5591986161990",
    "mensagem": "Olá! Vim pelo app VNEXUS TV."
  },
  "downloader": {
    "codigo": null,
    "endereco": "https://vnexustv.vnexustec.com.br/baixar/firetv"
  },
  "secoes": {
    "topo": {
      "selo": "Reprodutor de listas IPTV",
      "titulo": "Sua lista IPTV,",
      "titulo_destaque": "em todas as telas.",
      "texto": "TV Box, Fire Stick, Android TV, celular e Smart TV. Guia de programação, filmes e séries organizados e um player rápido. Você traz a sua lista, o VNEXUS TV faz o resto.",
      "botao_principal": "Baixar agora",
      "botao_secundario": "Fale com a gente",
      "selos": [
        "Xtream Codes, M3U e MAC",
        "Guia EPG",
        "Multi-tela"
      ]
    },
    "downloads": {
      "titulo": "Escolha o seu aparelho",
      "texto": "Cada aparelho tem seu jeito de instalar. Selecione o seu e siga o passo a passo.",
      "aviso": "Baixe somente por este site ou pelas lojas oficiais."
    },
    "como_funciona": {
      "titulo": "Três passos e pronto",
      "passos": [
        {
          "icone": "⬇",
          "titulo": "Baixe o app",
          "texto": "No seu aparelho, pelo site ou pela loja oficial."
        },
        {
          "icone": "👤",
          "titulo": "Crie sua conta",
          "texto": "Escolha um nome de usuário. Liberamos seu acesso rapidinho."
        },
        {
          "icone": "📺",
          "titulo": "Adicione sua lista",
          "texto": "Cole sua lista IPTV (ou receba a sua já configurada) e assista."
        }
      ]
    },
    "recursos": [
      {
        "titulo": "Guia de programação",
        "texto": "Grade completa estilo operadora."
      },
      {
        "titulo": "Filmes e séries",
        "texto": "Capas, sinopses, temporadas e “continuar assistindo”."
      },
      {
        "titulo": "Multi-tela",
        "texto": "Até 4 canais ao mesmo tempo."
      },
      {
        "titulo": "Velocidade",
        "texto": "Assista filmes e séries de 0.5x a 2x."
      },
      {
        "titulo": "Controle parental",
        "texto": "PIN para proteger categorias."
      },
      {
        "titulo": "Vários aparelhos",
        "texto": "TV, TV Box, Fire Stick e celular."
      }
    ],
    "planos": {
      "titulo": "Mensalidade do aplicativo",
      "texto": "O plano é para usar o VNEXUS TV. A lista IPTV é contratada com o seu provedor.",
      "beneficios": [
        "Todos os recursos",
        "Suporte pelo WhatsApp",
        "Atualizações incluídas"
      ],
      "botao": "Assinar pelo WhatsApp"
    },
    "duvidas": {
      "titulo": "Perguntas frequentes"
    },
    "chamada": {
      "titulo": "Ficou com dúvida? Chama a gente.",
      "texto": "Atendimento pelo WhatsApp",
      "botao": "Abrir WhatsApp"
    },
    "rodape": {
      "aviso_legal": "O VNEXUS TV é um reprodutor de mídia. Não fornece, hospeda ou comercializa canais, filmes, séries ou listas IPTV. Todo o conteúdo exibido vem das listas adicionadas pelo próprio usuário, que é responsável por ter direito de acesso a elas."
    }
  },
  "faq": [
    {
      "pergunta": "O VNEXUS TV vem com canais ou filmes?",
      "resposta": "Não. O VNEXUS TV é um reprodutor: você usa a lista IPTV que já tem com o seu provedor (Xtream Codes, M3U ou Portal MAC). Não vendemos nem fornecemos conteúdo."
    },
    {
      "pergunta": "Como começo a usar?",
      "resposta": "Baixe o app para o seu aparelho, crie sua conta com um nome de usuário e aguarde a liberação. Depois é só adicionar sua lista e assistir."
    },
    {
      "pergunta": "Meu Fire Stick é compatível?",
      "resposta": "Os modelos com Fire OS (4K, 4K Max, Lite, 3ª geração, Cube) instalam pelo Downloader. Os modelos novos com Vega OS (4K Select e HD 2026) só instalam pela Amazon Appstore."
    },
    {
      "pergunta": "Em quantos aparelhos posso usar?",
      "resposta": "Depende do plano. Você vê os aparelhos conectados em Configurações → Minha conta e pode desconectar quando quiser."
    },
    {
      "pergunta": "Como pago e renovo a mensalidade?",
      "resposta": "Pelo nosso WhatsApp, com Pix. Assim que o pagamento é confirmado, o acesso é liberado na hora."
    },
    {
      "pergunta": "É seguro instalar o APK?",
      "resposta": "Baixe apenas por este site oficial ou pelas lojas oficiais. O app é assinado e registrado como desenvolvedor verificado do Android."
    }
  ],
  "aparelhos": {
    "androidtv": {
      "nome": "Android TV / Google TV",
      "subtitulo": "TCL, Philips, Sony, Xiaomi, AOC e outras",
      "aviso": null,
      "passos": [
        {
          "titulo": "Pela loja (mais fácil)",
          "texto": "Na TV, abra a Google Play, busque **VNEXUS TV** e toque em Instalar."
        },
        {
          "titulo": "Ou pelo APK: instale o Downloader",
          "texto": "Na Google Play da TV, instale o app **Downloader**."
        },
        {
          "titulo": "Permita a instalação",
          "texto": "Configurações → Preferências do dispositivo → Segurança → **Fontes desconhecidas** → ative para o Downloader."
        },
        {
          "titulo": "Digite o código",
          "texto": "Abra o Downloader e digite o **código VNEXUS** mostrado ao lado."
        },
        {
          "titulo": "Instale e entre",
          "texto": "Toque em Instalar, abra o VNEXUS TV e faça login com seu usuário."
        }
      ],
      "video": null,
      "capitulos": []
    },
    "tvbox": {
      "nome": "TV Box Android",
      "subtitulo": "Mi Box e TV Box com Android",
      "aviso": null,
      "passos": [
        {
          "titulo": "Abra o Downloader ou o navegador",
          "texto": "Na TV Box, abra o **Downloader** (ou o navegador)."
        },
        {
          "titulo": "Digite o código ou o endereço",
          "texto": "Use o **código VNEXUS** ou acesse **vnexustv.vnexustec.com.br/baixar/android**."
        },
        {
          "titulo": "Permita fontes desconhecidas",
          "texto": "Quando pedir, autorize a instalação para esse app."
        },
        {
          "titulo": "Instale e entre",
          "texto": "Abra o VNEXUS TV e faça login."
        },
        {
          "titulo": "Sem internet no navegador? Use pendrive",
          "texto": "Baixe o APK no computador, copie para um pendrive e abra pelo gerenciador de arquivos da TV Box."
        }
      ],
      "video": null,
      "capitulos": []
    },
    "fire": {
      "nome": "Fire TV Stick",
      "subtitulo": "Fire OS: Stick 4K, 4K Max, Lite, 3ª geração, Cube",
      "aviso": "Seu Fire Stick tem **“Select”** no nome ou é o **HD de 2026**? Ele usa o sistema Vega e não instala APK. Veja a aba **Fire TV (novos)**.",
      "passos": [
        {
          "titulo": "Instale o Downloader",
          "texto": "Na tela inicial, pesquise **Downloader** e instale (é gratuito)."
        },
        {
          "titulo": "Ative as Opções do desenvolvedor",
          "texto": "Configurações → Minha Fire TV → Sobre → clique **7 vezes** no nome do aparelho."
        },
        {
          "titulo": "Libere o Downloader",
          "texto": "Minha Fire TV → Opções do desenvolvedor → **Instalar apps desconhecidos** → Downloader: Ativado."
        },
        {
          "titulo": "Digite o código",
          "texto": "Abra o Downloader e digite o **código VNEXUS**."
        },
        {
          "titulo": "Instale e entre",
          "texto": "Toque em Instalar, depois em Abrir, e faça login."
        }
      ],
      "video": null,
      "capitulos": []
    },
    "firenew": {
      "nome": "Fire TV (novos)",
      "subtitulo": "Stick 4K Select e Stick HD 2026 (Vega OS)",
      "aviso": null,
      "passos": [
        {
          "titulo": "Só pela loja da Amazon",
          "texto": "Esses modelos **não permitem instalar APK**. O VNEXUS TV vai estar na **Amazon Appstore**."
        },
        {
          "titulo": "Pesquise na tela inicial",
          "texto": "Quando disponível: busque **VNEXUS TV** e toque em Obter."
        },
        {
          "titulo": "Faça login",
          "texto": "Abra o app e entre com seu usuário."
        }
      ],
      "video": null,
      "capitulos": []
    },
    "lg": {
      "nome": "Smart TV LG",
      "subtitulo": "webOS",
      "aviso": null,
      "passos": [
        {
          "titulo": "Abra a LG Content Store",
          "texto": "No controle, aperte Home e abra a loja de apps da LG."
        },
        {
          "titulo": "Busque VNEXUS TV",
          "texto": "Quando aprovado pela LG, o app aparece na busca."
        },
        {
          "titulo": "Instale e entre",
          "texto": "Abra e faça login com seu usuário."
        }
      ],
      "video": null,
      "capitulos": []
    },
    "samsung": {
      "nome": "Smart TV Samsung",
      "subtitulo": "Tizen",
      "aviso": null,
      "passos": [
        {
          "titulo": "Em breve",
          "texto": "A versão para Samsung depende de parceria com a Samsung para o Brasil."
        },
        {
          "titulo": "Enquanto isso",
          "texto": "Use um TV Box ou Fire Stick ligado na TV, ou espelhe do celular."
        }
      ],
      "video": null,
      "capitulos": []
    },
    "android": {
      "nome": "Celular e tablet Android",
      "subtitulo": "Android 7 ou superior",
      "aviso": null,
      "passos": [
        {
          "titulo": "Pela loja",
          "texto": "Abra a Google Play, busque **VNEXUS TV** e instale."
        },
        {
          "titulo": "Ou baixe o APK",
          "texto": "Toque em **Baixar APK** nesta página."
        },
        {
          "titulo": "Autorize",
          "texto": "Quando o Android pedir, permita instalar a partir do navegador."
        },
        {
          "titulo": "Entre",
          "texto": "Abra o app e faça login."
        }
      ],
      "video": null,
      "capitulos": []
    },
    "iphone": {
      "nome": "iPhone e iPad",
      "subtitulo": "iOS",
      "aviso": null,
      "passos": [
        {
          "titulo": "Em breve na App Store",
          "texto": "A versão para iPhone e iPad está nos planos."
        },
        {
          "titulo": "Quer ser avisado?",
          "texto": "Fale com a gente no WhatsApp e avisamos no lançamento."
        }
      ],
      "video": null,
      "capitulos": []
    },
    "pc": {
      "nome": "Computador",
      "subtitulo": "Windows",
      "aviso": null,
      "passos": [
        {
          "titulo": "Em breve",
          "texto": "Versão para Windows em desenvolvimento."
        },
        {
          "titulo": "Para gerenciar a conta",
          "texto": "Use o celular ou fale com a gente no WhatsApp."
        }
      ],
      "video": null,
      "capitulos": []
    }
  },
  "termos": {
    "texto": "## 1. O que é o VNEXUS TV\n\nO VNEXUS TV é um aplicativo reprodutor de mídia. Ele organiza e reproduz listas IPTV (Xtream Codes, M3U ou Portal MAC) que o próprio usuário adiciona. O VNEXUS TV não fornece, hospeda, vende nem distribui canais, filmes, séries ou listas IPTV.\n\n## 2. Responsabilidade pelo conteúdo\n\nTodo o conteúdo exibido no aplicativo vem das listas adicionadas pelo usuário ou contratadas por ele com o seu provedor. O usuário é o único responsável por ter direito de acesso a esse conteúdo e por respeitar as leis de direitos autorais. O VNEXUS TV não controla nem verifica o conteúdo das listas.\n\n## 3. Conta de acesso\n\nPara usar o aplicativo é preciso criar uma conta com um nome de usuário e aguardar a liberação.\n\nA conta é pessoal. O número de aparelhos ao mesmo tempo depende do plano contratado.\n\nVocê pode ver e desconectar os aparelhos em Configurações → Minha conta.\n\n## 4. Mensalidade do aplicativo\n\nO uso do VNEXUS TV é cobrado por uma mensalidade do aplicativo, paga pelo nosso WhatsApp, com Pix. A mensalidade é só pelo uso do aplicativo; a lista IPTV é contratada à parte com o seu provedor. Quando o plano vence, o acesso ao aplicativo fica bloqueado até a renovação.\n\n## 5. Uso permitido\n\nÉ proibido usar o aplicativo para atividades ilegais, tentar burlar o controle de acesso, compartilhar a conta além do limite do plano ou redistribuir o aplicativo modificado. Contas que descumprirem estes termos podem ser bloqueadas.\n\n## 6. Instalação\n\nBaixe o VNEXUS TV somente por este site ou pelas lojas oficiais. Não nos responsabilizamos por versões obtidas em outros lugares.\n\n## 7. Disponibilidade\n\nTrabalhamos para manter o aplicativo funcionando, mas ele pode passar por manutenções, atualizações ou interrupções. A qualidade da reprodução depende da sua internet e do seu provedor de lista.\n\n## 8. Alterações\n\nEstes termos podem ser atualizados. A data da última atualização fica no topo desta página.\n\n## 9. Contato\n\nDúvidas e suporte pelo nosso WhatsApp.",
    "atualizado_em": "2026-12-08T12:00:00-03:00"
  },
  "privacidade": {
    "texto": "## 1. Quais dados coletamos\n\n**Nome de usuário** escolhido ao criar a conta.\n\n**WhatsApp**, para liberação, cobrança da mensalidade e suporte.\n\n**Aparelhos conectados** à conta (nome e tipo do aparelho) e a data do **último acesso**, para controlar o limite de telas do plano.\n\nNão coletamos o conteúdo que você assiste. As listas IPTV que você adiciona ficam no seu aparelho; as listas enviadas pelo administrador ficam ligadas só à sua conta.\n\n## 2. Para que usamos\n\nLiberar e manter o seu acesso ao aplicativo.\n\nControlar o plano, o vencimento e o número de aparelhos.\n\nFalar com você sobre a conta, a renovação e o suporte.\n\n## 3. Onde os dados ficam\n\nOs dados ficam guardados no Supabase, serviço de banco de dados usado pelo VNEXUS TV, com regras de acesso: cada usuário só vê os próprios dados.\n\n## 4. Compartilhamento\n\nNão vendemos nem compartilhamos seus dados com terceiros, exceto quando a lei exigir.\n\n## 5. Seus direitos e exclusão\n\nVocê pode pedir a consulta, a correção ou a exclusão dos seus dados a qualquer momento pelo nosso WhatsApp. Ao excluir a conta, o acesso ao aplicativo é encerrado.\n\n## 6. Alterações\n\nEsta política pode ser atualizada. A data da última atualização fica no topo desta página.",
    "atualizado_em": "2026-12-08T12:00:00-03:00"
  }
};
