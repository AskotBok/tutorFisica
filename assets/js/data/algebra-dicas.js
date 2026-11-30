/* Dicas progressivas de Álgebra — três níveis por capítulo (e por exercício, quando o
   procedimento geral não se aplica). Chaves: "capítulo" (guia do capítulo) e
   "capítulo::índice" (exceção daquele exercício).
   r = o que reconhecer · m = como montar · e = onde se erra */
window.DICAS_ALG = Object.assign(window.DICAS_ALG || {}, {

  /* ---------------- Módulo 1 — Matrizes ---------------- */
  "a1-1": {
    r: '<p><strong>Qual é o tipo?</strong> Antes de qualquer conta, escreve «linhas × colunas». É o tipo que decide se uma operação existe e se a matriz pode ser quadrada.</p>',
    m: '<p>Para o elemento <span class="math">(<i>A</i>)<sub><i>ij</i></sub></span>, conta as linhas e as colunas a partir de <b>1</b>. Para «explicitar» uma matriz, faz uma grelha e aplica a fórmula a cada par <span class="math">(<i>i</i>, <i>j</i>)</span>.</p>',
    e: '<p>Diagonal, triangular e escalar não são sinónimos: a diagonal exige zeros <em>fora</em>; a escalar exige ainda a diagonal toda igual. E uma matriz <span class="math">1×1</span> é quadrada.</p>'
  },
  "a1-1::1": {
    r: '<p>Aqui não há contas: é classificar. Para cada proposição, pergunta qual é a <em>condição</em> daquele tipo de matriz.</p>',
    m: '<p>Testa três coisas, por esta ordem: zeros fora da diagonal? elementos da diagonal iguais? zeros só de um lado da diagonal?</p>',
    e: '<p>Toda a matriz diagonal é triangular (superior e inferior) e toda a diagonal com entradas iguais é escalar — por isso há afirmações verdadeiras que parecem falsas.</p>'
  },
  "a1-1::2": {
    r: '<p>«Explicitar» = escrever a matriz toda, sem deixar letras na fórmula.</p>',
    m: '<p>Constrói uma grelha do tipo indicado e substitui <span class="math"><i>i</i></span> e <span class="math"><i>j</i></span> em cada casa; nas fórmulas com <span class="math"><i>ij</i></span>, multiplica os índices.</p>',
    e: '<p>Trocar a ordem: <span class="math">(A)<sub>ij</sub> = j − i</span> não é o mesmo que <span class="math">i − j</span>. Confirma a primeira e a última casa.</p>'
  },
  "a1-2": {
    r: '<p>Duas perguntas antes de calcular: <b>as dimensões encaixam?</b> e <b>a ordem dos fatores importa?</b></p>',
    m: '<p><span class="math">AB</span> existe se o nº de colunas de <i>A</i> for igual ao nº de linhas de <i>B</i>; o elemento <span class="math">(<i>i</i>,<i>j</i>)</span> de <span class="math">AB</span> é «linha <i>i</i> de <i>A</i> · coluna <i>j</i> de <i>B</i>».</p>',
    e: '<p><span class="math">AB ≠ BA</span> em geral e <span class="math">(<i>A</i>+<i>B</i>)² ≠ <i>A</i>²+2<i>AB</i>+<i>B</i>²</span>. E <span class="math">2<i>A</i> − 3<i>B</i>²</span> só existe se <span class="math"><i>B</i>²</span> existir e tiver o tipo de <i>A</i>.</p>'
  },
  "a1-2::2": {
    r: '<p>Não há contas nenhumas: só tipos e compatibilidade.</p>',
    m: '<p>Escreve o tipo de cada matriz ao lado do nome e aplica a regra <span class="math">(m×n)(n×p)</span> passo a passo, incluindo as potências.</p>',
    e: '<p>«Ordem 2» quer dizer <span class="math">2×2</span>. Somar exige o <em>mesmo</em> tipo; multiplicar exige encaixe. Uma proposição pode falhar só num dos dois requisitos.</p>'
  },
  "a1-3": {
    r: '<p>Traço é só a diagonal — não precisas de mais nada. Simétrica, antissimétrica e ortogonal leem-se pela definição.</p>',
    m: '<p>Soma a diagonal para <span class="math">tr(<i>A</i>)</span>; troca linhas com colunas para <span class="math"><i>A</i><sup>T</sup></span>; testa <span class="math"><i>A</i><sup>T</sup><i>A</i> = <i>I</i></span> para ortogonal.</p>',
    e: '<p><span class="math">tr(<i>AB</i>) = tr(<i>BA</i>)</span>, mas <span class="math">tr(<i>A</i>)·tr(<i>B</i>)</span> não é <span class="math">tr(<i>AB</i>)</span>. Numa antissimétrica a diagonal é obrigatoriamente nula.</p>'
  },
  "a1-3::1": {
    r: '<p>Para provar uma propriedade de matrizes usa as definições e as regras da transposta; para a refutar, chega um par de matrizes.</p>',
    m: '<p>Parte de <span class="math">(<i>AB</i>)<sup>T</sup> = <i>B</i><sup>T</sup><i>A</i><sup>T</sup></span> e de <span class="math">(<i>A</i>+<i>B</i>)<sup>T</sup> = <i>A</i><sup>T</sup>+<i>B</i><sup>T</sup></span> e compara com o que a proposição afirma.</p>',
    e: '<p>Concluir «é verdade» a partir de um exemplo não prova nada; e trocar a ordem em <span class="math"><i>B</i><sup>T</sup><i>A</i><sup>T</sup></span> é o erro que faz parecer que o produto de simétricas é simétrico.</p>'
  },
  "a1-4": {
    r: '<p>A inversa existe se e só se o sistema homogéneo só tiver a solução nula. Em matrizes pequenas, o determinante decide.</p>',
    m: '<p>Gauss-Jordan em <span class="math">[<i>A</i> | <i>I</i>]</span> até <span class="math">[<i>I</i> | <i>A</i><sup>−1</sup>]</span>: se aparecer uma linha de zeros à esquerda, não há inversa.</p>',
    e: '<p><span class="math">(<i>A</i>+<i>B</i>)<sup>−1</sup> ≠ <i>A</i><sup>−1</sup>+<i>B</i><sup>−1</sup></span>. Verifica sempre com <span class="math"><i>A</i>·<i>A</i><sup>−1</sup> = <i>I</i></span> — é a conta que apanha sinais trocados.</p>'
  },
  "a1-4::1": {
    r: '<p>É para <em>refutar</em>, não para provar: um contraexemplo bem escolhido resolve.</p>',
    m: '<p>Tenta matrizes <span class="math">2×2</span> muito simples (por exemplo <span class="math"><i>I</i></span> e <span class="math">diag(2,2)</span>) e compara os dois lados.</p>',
    e: '<p>Escolher um exemplo onde a igualdade <em>se verifica</em> não prova a proposição. Para a considerar falsa basta um caso em que falhe.</p>'
  },
  "a1-5": {
    r: '<p><span class="math">car(<i>A</i>)</span> é o número de pivôs da forma de escada. É isso que decide invertibilidade e a classificação de sistemas.</p>',
    m: '<p>Escolhe um pivot na primeira coluna, elimina abaixo, passa à coluna seguinte. Para a <b>forma reduzida</b>, elimina também acima e normaliza cada pivot a 1.</p>',
    e: '<p>A característica é o número de <em>linhas não nulas</em> da forma de escada, não o número de linhas da matriz. E multiplicar uma linha por 0 não é operação elementar.</p>'
  },
  "a1-5::1": {
    r: '<p>São proposições universais (<span class="math">∀</span>): para as provar precisas de argumento, para as negar basta um exemplo.</p>',
    m: '<p>Testa com matrizes nulas e com matrizes que só têm uma entrada não nula; as identidades <span class="math"><i>A</i>² = 0</span> e <span class="math"><i>A</i>² = <i>I</i></span> têm muitos casos além dos óbvios.</p>',
    e: '<p>«Não encontro contraexemplo» não é prova. E há matrizes não nulas com quadrado nulo — é o exemplo mais usado nestas proposições.</p>'
  },

  /* ---------------- Módulo 2 — Determinantes ---------------- */
  "a2-1": {
    r: '<p>Escolhe o método pela estrutura: <span class="math">2×2</span> → fórmula; <span class="math">3×3</span> → Sarrus; linha ou coluna com zeros → Laplace.</p>',
    m: '<p>Escreve a matriz, escolhe a linha/coluna que vais usar e só depois desenvolve os cofatores.</p>',
    e: '<p>O cofator leva o sinal <span class="math">(−1)<sup><i>i</i>+<i>j</i></sup></span>; em Sarrus somam-se as descendentes e subtraem-se as ascendentes. Um sinal trocado dá o simétrico do valor.</p>'
  },
  "a2-2": {
    r: '<p>Se o enunciado dá <span class="math">|<i>A</i>|</span> e <span class="math">|<i>B</i>|</span> sem dar as matrizes, é para usar propriedades — não para calcular.</p>',
    m: '<p>Usa <span class="math">|<i>AB</i>| = |<i>A</i>||<i>B</i>|</span>, <span class="math">|<i>A</i><sup>T</sup>| = |<i>A</i>|</span>, <span class="math">|<i>A</i><sup>−1</sup>| = 1/|<i>A</i>|</span> e <span class="math">|<i>kA</i>| = <i>k</i><sup><i>n</i></sup>|<i>A</i>|</span>, com <span class="math"><i>n</i></span> a ordem.</p>',
    e: '<p><span class="math">|<i>A</i>+<i>B</i>| ≠ |<i>A</i>|+|<i>B</i>|</span> e <span class="math">|<i>kA</i>| ≠ <i>k</i>|<i>A</i>|</span>: o expoente <span class="math"><i>n</i></span> é o erro mais frequente.</p>'
  },
  "a2-2::0": {
    r: '<p>Cada proposição é uma armadilha de propriedades: quase todas as que «parecem» regras do produto falham na soma.</p>',
    m: '<p>Escreve a regra verdadeira ao lado da afirmação e compara: <span class="math">|<i>cA</i>|</span>, <span class="math">|<i>A</i>+<i>B</i>|</span>, <span class="math">|<i>AB</i>|</span>, <span class="math">|<i>A</i><sup>T</sup>|</span>.</p>',
    e: '<p>Para ordem 2, <span class="math">|−<i>A</i>| = (−1)²|<i>A</i>| = |<i>A</i>|</span> — o sinal desaparece com expoente par. É o caso que engana.</p>'
  },
  "a2-2::3": {
    r: '<p>«Sem calcular» quer dizer: procura a estrutura (linhas/colunas proporcionais ou de zeros).</p>',
    m: '<p>Se uma coluna é toda nula, <span class="math">|A| = 0</span>; se duas linhas são proporcionais, o mesmo.</p>',
    e: '<p>Não confundas «tem muitos zeros» com «é singular»: o determinante pode ser não nulo (por exemplo se for triangular).</p>'
  },
  "a2-3": {
    r: '<p>A adjunta é a transposta da matriz dos complementos algébricos. Só compensa como atalho quando <span class="math">|<i>A</i>| ≠ 0</span> e a ordem é pequena.</p>',
    m: '<p>Calcula todos os cofatores com o sinal <span class="math">(−1)<sup><i>i</i>+<i>j</i></sup></span>, transpõe a matriz dos cofatores e divide por <span class="math">|<i>A</i>|</span>.</p>',
    e: '<p>Esquecer a transposição (a adjunta não é a matriz dos cofatores) e esquecer o sinal do cofator são os dois erros clássicos.</p>'
  },
  "a2-4": {
    r: '<p>«Para que valores é invertível» = resolver <span class="math">|<i>A</i>| = 0</span> e excluir essas raízes.</p>',
    m: '<p>Calcula <span class="math">|<i>A</i>|</span> como expressão no parâmetro, fatoriza (Ruffini ajuda) e escreve a resposta como <span class="math">ℝ ∖ {…}</span>.</p>',
    e: '<p>Responder «quando <span class="math">|<i>A</i>| ≠ 0</span>» sem resolver a equação não é resposta; e uma raiz dupla não acrescenta exclusões novas.</p>'
  },

  /* ---------------- Módulo 3 — Sistemas ---------------- */
  "a3-1": {
    r: '<p>«Sem resolver» é o sinal de Rouché-Capelli: comparar <span class="math">car(<i>A</i>)</span> com <span class="math">car(<i>A</i>|<i>b</i>)</span>.</p>',
    m: '<p>Escreve a matriz ampliada, escalona e conta os pivôs nas duas partes (sem e com a coluna dos termos independentes).</p>',
    e: '<p><span class="math">car(<i>A</i>) = car(<i>A</i>|<i>b</i>) &lt; n</span> é possível e <b>indeterminado</b>, com <span class="math">n − car</span> variáveis livres — não «determinado».</p>'
  },
  "a3-1::1": {
    r: '<p>Perguntas de classificação: pensa em <span class="math">car(<i>A</i>)</span> vs. <span class="math">car(<i>A</i>|<i>b</i>)</span> e no nº de incógnitas.</p>',
    m: '<p>Para o homogéneo, repara que <span class="math"><i>b</i> = 0</span> nunca acrescenta pivôs; para «muitas incógnitas», conta graus de liberdade.</p>',
    e: '<p>Homogéneo é sempre possível (a solução nula), mas isso não quer dizer determinado. Com mais incógnitas do que equações nunca é determinado.</p>'
  },
  "a3-2": {
    r: '<p>O plano é sempre o mesmo: forma de escada da ampliada e depois ler as incógnitas de baixo para cima.</p>',
    m: '<p>Um pivot por coluna, eliminar abaixo; no fim substituir para trás e escrever o conjunto-solução com as variáveis livres como parâmetros.</p>',
    e: '<p>Dar um ponto quando a solução é uma reta ou um plano (perder a variável livre) e esquecer a substituição para trás.</p>'
  },
  "a3-3": {
    r: '<p>O parâmetro entra no pivot: o que decide a classificação é <em>onde</em> ele se anula.</p>',
    m: '<p>Escalona mantendo o parâmetro à vista, escreve os pivôs em função dele e separa os casos: valores que anulam um pivot vs. os restantes.</p>',
    e: '<p>Dizer só «se <span class="math">α = 2</span> é impossível» não é discutir: é preciso classificar <em>todos</em> os casos e indicar quantas soluções há em cada um.</p>'
  },
  "a3-3::2": {
    r: '<p>Pergunta de escolha múltipla sobre discussão: a matriz já está triangular, logo os pivôs são a diagonal.</p>',
    m: '<p>Lê os pivôs (<span class="math">1</span>, <span class="math">1</span>, <span class="math">k₁−1</span>) e o termo <span class="math">k₂+k₁</span> da última equação; discute pelo valor de <span class="math">k₁</span>.</p>',
    e: '<p>Se o último pivot é nulo, o que decide é o lado direito: nulo → indeterminado; não nulo → impossível.</p>'
  },
  "a3-4": {
    r: '<p>Cramer só para sistema quadrado com <span class="math">|<i>A</i>| ≠ 0</span>; um homogéneo só tem soluções não nulas se <span class="math">|<i>A</i>| = 0</span>.</p>',
    m: '<p>Calcula <span class="math">|<i>A</i>|</span> uma vez e depois <span class="math">|<i>A</i><sub><i>i</i></sub>|</span>, substituindo a coluna <i>i</i> pelo termo independente: <span class="math"><i>x</i><sub><i>i</i></sub> = |<i>A</i><sub><i>i</i></sub>|/|<i>A</i>|</span>.</p>',
    e: '<p>Substituir a coluna errada e trocar o sinal de <span class="math"><i>x</i><sub><i>i</i></sub></span>. Confirma a solução no sistema original — é rápido.</p>'
  },
  "a3-4::1": {
    r: '<p>«Determinar a equação» = descobrir coeficientes desconhecidos: é um sistema linear disfarçado.</p>',
    m: '<p>Escreve <span class="math">y = ax² + bx + c</span> e substitui cada ponto, obtendo uma equação em <span class="math">a, b, c</span>; resolve o sistema.</p>',
    e: '<p>Trocar a ordem das coordenadas ao substituir (<span class="math">x</span> é a primeira, <span class="math">y</span> a segunda). Confirma no fim com os três pontos.</p>'
  },

  /* ---------------- Módulo 4 — Espaços vetoriais ---------------- */
  "a4-1": {
    r: '<p>Para <b>provar</b>: as três condições (ou <span class="math">αu + βv ∈ F</span>, que as resume). Para <b>refutar</b>: um contraexemplo chega.</p>',
    m: '<p>Caracteriza os elementos de <span class="math">F</span> («é da forma …»), testa o vetor nulo e depois a soma e o produto por escalar com elementos genéricos.</p>',
    e: '<p>«Contém o zero» não chega, e mostrar um exemplo que funciona não prova nada. Desconfia de restrições de sinal e de equações não lineares.</p>'
  },
  "a4-1::0": {
    r: '<p>O enunciado pede <b>contraexemplos</b>: uma condição que falhe é suficiente.</p>',
    m: '<p>Caracteriza o conjunto («os elementos são…»), escreve dois elementos genéricos e testa <span class="math">u + v</span>; se falhar o fecho, acabou.</p>',
    e: '<p>Não basta dizer «não é subespaço». É preciso mostrar <em>qual</em> condição falha e com <em>que</em> elementos.</p>'
  },
  "a4-1::1": {
    r: '<p>Proposições sobre conjuntos definidos por equações: uma equação linear homogénea dá sempre subespaço; com termo independente ou não linear, não.</p>',
    m: '<p>Reescreve a condição na forma <span class="math">= 0</span> (ou repara que não é possível) e aplica o critério.</p>',
    e: '<p><span class="math">x = 1 − y</span> tem termo independente (não é subespaço); <span class="math">x = y²</span> não é linear. Ambos «parecem» equações inofensivas.</p>'
  },
  "a4-2": {
    r: '<p>Pertencer a <span class="math">〈u, v〉</span> é o sistema <span class="math">αu + βv = w</span> ter solução; gerar <span class="math">ℝ<sup>n</sup></span> decide-se pela característica da matriz dos vetores.</p>',
    m: '<p>Põe os vetores nas colunas (ou nas linhas) e resolve o sistema, ou conta os pivôs.</p>',
    e: '<p>Em <span class="math">ℝ²</span> dois vetores só geram se não forem múltiplos; três vetores em <span class="math">ℝ²</span> nunca são LI. Se o sistema é impossível, a resposta é «não é combinação».</p>'
  },
  "a4-3": {
    r: '<p>LI ⇔ <span class="math">car(<i>M</i>)</span> igual ao número de vetores, com os vetores nas colunas de <span class="math"><i>M</i></span>.</p>',
    m: '<p>Escreve <span class="math">α₁v₁ + ⋯ + αₖvₖ = 0</span>, monta a matriz e escalona.</p>',
    e: '<p>«Nenhum é múltiplo de outro» só decide para <em>dois</em> vetores. Em <span class="math">ℝ<sup>n</sup></span> mais de <span class="math">n</span> vetores são sempre LD.</p>'
  },
  "a4-3::1": {
    r: '<p>Perguntas de pertença a um subespaço gerado: cada uma é um sistema (ou uma característica).</p>',
    m: '<p>Iguala o vetor a uma combinação dos geradores e vê se o sistema é possível; se os geradores forem múltiplos, o subespaço é uma reta.</p>',
    e: '<p>O tipo de vetor tem de bater com o espaço: <span class="math">(1,0,0) ∈ ℝ³</span> não pode estar em <span class="math">〈(1,0)〉</span>, que só tem pares.</p>'
  },
  "a4-4": {
    r: '<p>Base = gera + é LI. Em <span class="math">ℝ<sup>n</sup></span>, com <span class="math">n</span> vetores, basta verificar uma das duas coisas.</p>',
    m: '<p>Para um subespaço dado por equações: resolve em ordem às variáveis principais e escreve a solução geral como combinação dos parâmetros livres.</p>',
    e: '<p>A dimensão é o número de parâmetros livres (<span class="math">n − car</span>), não o número de equações nem o número de variáveis.</p>'
  },

  /* ---------------- Módulo 5 — Valores próprios ---------------- */
  "a5-1": {
    r: '<p>Valores próprios = raízes de <span class="math">Π<sub><i>A</i></sub>(λ) = |<i>A</i> − λ<i>I</i>|</span>. Em <span class="math">2×2</span>, usa <span class="math">λ² − tr(<i>A</i>)λ + |<i>A</i>|</span>.</p>',
    m: '<p>Escreve <span class="math"><i>A</i> − λ<i>I</i></span> (só a diagonal muda), calcula o determinante, resolve e confirma com <span class="math">Σλ = tr(<i>A</i>)</span> e <span class="math">Πλ = |<i>A</i>|</span>.</p>',
    e: '<p><span class="math">|<i>A</i>−λ<i>I</i>|</span> e <span class="math">|λ<i>I</i>−<i>A</i>|</span> diferem por <span class="math">(−1)<sup>n</sup></span>: as raízes são as mesmas, mas as contas intermédias não. E <span class="math">0</span> é valor próprio ⇔ <span class="math">|<i>A</i>| = 0</span>.</p>'
  },
  "a5-2": {
    r: '<p><span class="math"><i>E</i>(λ)</span> é o conjunto-solução de <span class="math">(<i>A</i> − λ<i>I</i>)x = 0</span>: um subespaço de dimensão <span class="math"><i>n</i> − car(<i>A</i>−λ<i>I</i>)</span>.</p>',
    m: '<p>Substitui o λ já numérico, escalona e escreve os vetores próprios como combinação das variáveis livres.</p>',
    e: '<p>Vetor próprio nunca é o vetor nulo. E multiplicidade algébrica (do polinómio) ≠ geométrica (dimensão de <span class="math"><i>E</i>(λ)</span>).</p>'
  },
  "a5-3": {
    r: '<p>Diagonalizável ⇔ a soma das dimensões dos espaços próprios é <span class="math">n</span>; com <span class="math">n</span> valores próprios distintos é automático.</p>',
    m: '<p>Calcula o espetro e depois <span class="math"><i>E</i>(λ)</span> de cada valor; <span class="math"><i>P</i></span> tem os vetores próprios nas colunas e <span class="math"><i>D</i></span> os λ <b>na mesma ordem</b>.</p>',
    e: '<p>A ordem de <span class="math"><i>P</i></span> e de <span class="math"><i>D</i></span> tem de coincidir, e <span class="math"><i>P</i></span> tem de ser invertível — sem vetores próprios LI não há diagonalização.</p>'
  },
  "a5-3::0": {
    r: '<p>Para cada matriz, a pergunta é só uma: a dimensão total dos espaços próprios chega a <span class="math">n</span>?</p>',
    m: '<p>Se os valores próprios forem todos distintos, responde já; se houver um repetido, calcula <span class="math">car(<i>A</i> − λ<i>I</i>)</span> para esse λ.</p>',
    e: '<p>Uma matriz triangular com valores repetidos pode ser ou não diagonalizável: <span class="math">[[1,1],[0,1]]</span> não é, <span class="math"><i>I</i></span> é. Não decidas pela triangularidade.</p>'
  },
  "a5-3::1": {
    r: '<p>O enunciado já diz que é diagonalizável: falta <em>construir</em> <span class="math"><i>P</i></span> e <span class="math"><i>D</i></span>.</p>',
    m: '<p>Calcula o espetro, escreve uma base de cada espaço próprio (incluindo o repetido) e usa-a nas colunas de <span class="math"><i>P</i></span>.</p>',
    e: '<p>Faltar um vetor próprio do valor repetido: se <span class="math">λ</span> é duplo, o espaço próprio tem de ter dimensão 2.</p>'
  },
  "a5-4": {
    r: '<p>Se só há traço, determinante ou relações entre matrizes, o caminho é usar propriedades — não calcular.</p>',
    m: '<p><span class="math">Σλ = tr(<i>A</i>)</span>, <span class="math">Πλ = |<i>A</i>|</span>; <span class="math">λ(<i>A</i>²) = λ²</span>, <span class="math">λ(<i>A</i><sup>−1</sup>) = 1/λ</span>, <span class="math">λ(<i>A</i>−α<i>I</i>) = λ−α</span>.</p>',
    e: '<p><span class="math">λ(<i>A</i>+<i>B</i>) ≠ λ(<i>A</i>) + λ(<i>B</i>)</span>: só as relações com potências, inversa e transposta são válidas.</p>'
  },
  "a5-4::1": {
    r: '<p>Testa cada alínea com o espetro, em vez de calcular determinantes de matrizes novas.</p>',
    m: '<p>Espetro de <span class="math"><i>A</i></span> → espetro de <span class="math"><i>A</i>²</span>, de <span class="math"><i>A</i>−4<i>I</i></span> e de <span class="math"><i>A</i><sup>−1</sup>+<i>I</i></span> pelas regras; a alínea certa é a que tem um λ nulo.</p>',
    e: '<p><span class="math">|<i>M</i>| = 0</span> ⇔ <span class="math">0</span> é valor próprio de <span class="math"><i>M</i></span>. É o critério que resolve a escolha sem contas.</p>'
  },
  "a5-4::2": {
    r: '<p>O polinómio característico está dado fatorizado: o espetro são as raízes.</p>',
    m: '<p>Iguala cada fator a zero: <span class="math">1 − λ = 0</span> e <span class="math">λ² − 9 = 0</span>.</p>',
    e: '<p>De <span class="math">λ² − 9 = 0</span> saem <em>duas</em> raízes (<span class="math">±3</span>) — é o que se esquece com mais frequência.</p>'
  },

  /* ---------------- Módulo 6 — Geometria analítica ---------------- */
  "a6-1": {
    r: '<p>O produto interno dá um número; é com ele que se fazem normas, ângulos e ortogonalidade.</p>',
    m: '<p><span class="math">u·v</span> = soma dos produtos coordenada a coordenada; <span class="math">cos θ = u·v/(‖u‖‖v‖)</span>.</p>',
    e: '<p>O ângulo está sempre entre <span class="math">0°</span> e <span class="math">180°</span>. Produto interno nulo = ortogonais (90°), não paralelos.</p>'
  },
  "a6-2": {
    r: '<p>O produto externo dá um vetor: usa-o quando precisas de algo perpendicular a dois vetores (normal de um plano, área).</p>',
    m: '<p>Escreve o determinante simbólico com <span class="math">e₁, e₂, e₃</span> na 1.ª linha; o termo do meio leva o sinal trocado.</p>',
    e: '<p>O sinal do termo <span class="math">e₂</span> é o erro clássico, e <span class="math">v × u = −(u × v)</span>: não é comutativo.</p>'
  },
  "a6-2::0": {
    r: '<p>Duas alíneas: calcular (determinante simbólico) e depois <em>provar</em> perpendicularidade com produtos internos.</p>',
    m: '<p>Calcula <span class="math">x×y</span>; para <span class="math">y×x</span> usa a anti-comutatividade; na alínea (b) faz os dois produtos internos e mostra que dão 0.</p>',
    e: '<p>«É perpendicular porque se vê» não é justificação: a prova é <span class="math">(x×y)·x = 0</span> e <span class="math">(x×y)·y = 0</span>.</p>'
  },
  "a6-3": {
    r: '<p>Reta: um ponto e um diretor. Plano: um ponto e uma normal (ou dois diretores — a normal é o produto externo).</p>',
    m: '<p>Plano por um ponto: <span class="math">n·(<i>P</i>−<i>A</i>) = 0</span> → <span class="math">n₁x+n₂y+n₃z = n·A</span>. Reta por dois pontos: <span class="math">v = B − A</span>.</p>',
    e: '<p>Diretor e normal não se trocam. Se uma componente do diretor é nula, não divides por zero: escreves a igualdade parcial e a coordenada constante.</p>'
  },
  "a6-4": {
    r: '<p>Distância → norma de um produto interno ou externo. Ângulo → cosseno (retas e planos) ou <b>seno</b> (reta–plano).</p>',
    m: '<p>Ponto–plano: <span class="math">|ax₀+by₀+cz₀−d|/‖n‖</span>. Ponto–reta: <span class="math">‖(<i>P</i>−<i>P</i>₀)×v‖/‖v‖</span>. Reta–plano: <span class="math">sen θ = |v·n|/(‖v‖‖n‖)</span>.</p>',
    e: '<p>Usar o cosseno no ângulo reta–plano dá o complementar; e na distância ao plano divide-se por <span class="math">‖n‖</span>, não por <span class="math">‖v‖</span>.</p>'
  },
  "a6-5": {
    r: '<p>Agrupa os termos, completa os quadrados e compara com a forma canónica <span class="math">x²/a² ± y²/b² = 1</span>.</p>',
    m: '<p>Completa o quadrado em cada variável e divide pelo termo independente para ficar <span class="math">1</span> do lado direito.</p>',
    e: '<p>Sinais iguais e denominadores iguais → circunferência; iguais e diferentes → elipse; opostos → hipérbole. Em <span class="math">ℝ³</span>, um termo linear indica parabolóide.</p>'
  }
});
