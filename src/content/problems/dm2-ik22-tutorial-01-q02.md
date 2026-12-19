---
id: "dm2-ik22-tutorial-01-q02"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Tutorial 1 - Discrete Mathematics 2 (ik-22)"
paper_slug: "dm2-ik22-tutorial-01"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Soal dan Pembahasan Tutorial 1.pdf (pp. 1-3)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Soal dan Pembahasan Tutorial 1.pdf (pp. 1-3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The paper prints no academic year or term, so both are Unknown."
  - "The paper labels this item under 'Materi: Keterbagian [ada sedikit menyinggung materi GCD, tapi secara garis besar tentang keterbagian]'."
---

## Problem

Dikatakan suatu hubungan "menarik" antara dua bilangan $x$ dan $y$, bila berlaku $xy$ adalah bilangan "kuadrat sempurna".

Dari pernyataan tersebut, buktikanlah dengan konsep keterbagian bahwa untuk tiga buah bilangan $m$, $n$, dan $k$, akan berlaku bahwa:

"Jika $m$ dan $n$ saling 'menarik' dan $n$ dan $k$ saling 'menarik', maka $m$ dan $k$ juga pasti saling menarik"

## Hint

A perfect square is $k^2$ for some natural number $k$. Write $mn = a^2$ and $nk = b^2$, multiply the two equations, and the goal becomes showing that $ab/n$ is a natural number, a divisibility statement $n^2 \mid (ab)^2$. Factor $m$, $n$ and $n$, $k$ through their GCDs for that.

## Solution

Call a number a perfect square when it equals $k^2$ for some natural number $k$. Then $x$ and $y$ are "menarik" exactly when $xy = k^2$ for some natural $k$.

Assume $m$ and $n$ are menarik, and $n$ and $k$ are menarik. Then there are natural numbers $a$ and $b$ with

$$mn = a^2 \quad (i), \qquad nk = b^2 \quad (ii).$$

We want to show that $mk$ is a perfect square. Multiplying (i) and (ii) gives

$$
(mn)(nk) = a^2 b^2
\quad\Rightarrow\quad m n^2 k = (ab)^2
\quad\Rightarrow\quad mk = \frac{(ab)^2}{n^2} = \left(\frac{ab}{n}\right)^2.
$$

Thus $mk$ is the square of $ab/n$, but that square root need not be a natural number, since division is not closed on the natural numbers (unlike multiplication). It remains to prove that $\left(\frac{ab}{n}\right)^2$ is a natural number using divisibility, that is, to prove $n^2 \mid (ab)^2$.

Now use the GCD. Let $\gcd(m, n) = x$. Then $m = xs$ (1) and $n = xt$ (2) for natural numbers $s$ and $t$, hence

$$mn = (xs)(xt) = x^2 st \quad (3).$$

For example, $\gcd(18, 15) = 3$ with $18 = 3 \cdot 6$ and $15 = 3 \cdot 5$.

Likewise let $\gcd(n, k) = y$. Then $n = yu$ (4) and $k = yv$ (5) for natural numbers $u$ and $v$, hence

$$nk = (yu)(yv) = y^2 uv \quad (6).$$

Multiplying (3) and (6):

$$mn \cdot nk = (x^2 st)(y^2 uv) = x^2 y^2 stuv.$$

Since $n^2 = (xt)(yu) = xytu$, we get

$$
mk = \frac{x^2 y^2 stuv}{n \cdot n}
= \frac{x^2 y^2 stuv}{(xt)(yu)}
= xysv.
$$

Because $x$, $y$, $s$, and $v$ are natural numbers, $mk$ is a natural number. Since $mk = (ab/n)^2$ is also a square, the number $ab/n$ is a rational number whose square is an integer, hence an integer, and $mk$ is a perfect square. Therefore $m$ and $k$ are menarik, which proves the claim.

## Rubric Notes

The source prints no point weights. Official solution, verbatim (math in KaTeX):

Menurut definisi, bilangan kuadrat sempurna adalah suatu bilangan yang dapat dibentuk dari suatu bilangan asli yang dikuadratkan. Dengan kata lain, bilangan tersebut dapat membentuk suatu ekspresi $k^2$, untuk suatu bilangan asli $k$.

Maka, menurut definisi, $xy$ adalah suatu bilangan kuadrat sempurna bila $xy = k^2$ untuk suatu bilangan asli $k$.

Dari anteseden yang diberikan, dikatakan $m$ dan $n$ saling menarik, sehingga kita dapat membentuk $m \times n = a^2$ (i) untuk suatu bilangan asli $a$. Selanjutnya, kita juga memperoleh bahwa $n$ dan $k$ saling menarik, sehingga dapat dibentuk $n \times k = b^2$ (ii) untuk suatu bilangan asli $b$. Dari hal tersebut, ingin dibuktikan bahwa $m \times k = c^2$ untuk suatu bilangan asli $c$.

Dengan mengalikan persamaan (i) dan (ii), kita akan memperoleh:

$$(m \times n) \times (n \times k) = a^2 b^2$$

$$m \times n^2 \times k = (ab)^2$$

$$m \times k = \frac{(ab)^2}{n^2} = \left(\frac{ab}{n}\right)^2$$

Dari operasi-operasi di atas, kita telah membentuk $m \times k$ menjadi suatu kuadrat dari bilangan $\frac{ab}{n}$. Namun, $\left(\frac{ab}{n}\right)^2$ belum tentu merupakan suatu bilangan kuadrat sempurna, karena dapat saja berlaku bahwa $\frac{ab}{n}$ bukan bilangan asli (operasi pembagian pada bilangan asli tidak bersifat tertutup, lain halnya dengan operasi perkalian). Oleh karena itu, kita perlu membuktikan bahwa $\left(\frac{ab}{n}\right)^2$ merupakan suatu bilangan asli dengan menggunakan konsep keterbagian.

Akan dibuktikan bahwa $n^2 \mid (ab)^2$

Untuk sembarang bilangan asli $m$, $n$, dan $k$, akan berlaku dengan konsep GCD, bahwa misalkan $\mathrm{GCD}(m, n) = x$ (terdapat suatu faktor yang sama antara m dan n, yaitu bilangan x), akan berlaku bahwa $m = xs$ (1) dan $n = xt$ (2), untuk bilangan asli s dan t [Sebagai contoh, untuk 2 bilangan yaitu 18 dan 15, akan berlaku bahwa $\mathrm{GCD}(18, 15) = 3$, dan kita dapat menyusun kedua bilangan tersebut menjadi $18 = 3 \times 6$ dan $15 = 3 \times 5$]. Sehingga, dengan mengalikan (1) dan (2), kita dapat memperoleh bahwa $mn = (xs)(xt) = x^2 st$ (3).

Selanjutnya, dengan proses yang sama, kita dapat memisalkan bahwa $\mathrm{GCD}(n, k) = y$, sehingga akan berlaku bahwa $n = yu$ (4) dan $k = yv$ (5), untuk bilangan asli u dan v. Dengan mengalikan (4) dan (5), akan diperoleh $nk = (yu)(yv) = y^2 uv$ (6).

Dengan mengalikan persamaan (3) dan (6), maka kita akan memperoleh:

$$mn \times nk = (x^2 st)(y^2 uv) = x^2 y^2 stuv$$

$$m \times k = \frac{x^2 y^2 stuv}{n \times n} = \frac{x^2 y^2 stuv}{(xt)(yu)} = xysv$$

Karena masing-masing x, y, s, dan v adalah bilangan asli, maka kita dapat menyimpulkan bahwa $m \times k$ pasti bilangan asli. Selanjutnya, kita dapat mengimplikasikan dari proses sebelumnya bahwa karena $m \times k$ dapat dibentuk menjadi suatu bilangan kuadrat, dan $m \times k$ juga bilangan asli, maka dapat disimpulkan bahwa $m \times k$ adalah bilangan kuadrat sempurna.

Akibatnya, kita telah membuktikan bahwa $m \times k$ adalah bilangan kuadrat sempurna, sehingga hubungan "menarik" tetap terpenuhi.
