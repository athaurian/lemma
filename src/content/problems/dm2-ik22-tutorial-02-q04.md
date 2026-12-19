---
id: "dm2-ik22-tutorial-02-q04"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Tutorial 2 - Discrete Mathematics 2 (ik-22)"
paper_slug: "dm2-ik22-tutorial-02"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Pembahasan Tutorial 2.pdf (pp. 7-8)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Pembahasan Tutorial 2.pdf (pp. 7-8)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no academic year or term. Both are Unknown."
  - "The source does not number this item. The number reflects its order in the deck."
  - "The derived congruence 5x congruent to 3 modulo 5 is unsatisfiable because gcd(5,5) = 5 does not divide 3. The rubric's inverse question concerns b = 3 modulo c = 5."
---

## Problem

Jika $7x + 4$ bersisa $2x + 7$ saat dibagi $5$, maka $x$ dapat dinyatakan dalam sebuah kongruensi linear $ax \equiv b \pmod{c}$, dengan $a$, $b$, $c$ bilangan bulat positif. Berapakah nilai $a$, $b$, $c$? Lalu, berapakah nilai bilangan bulat negatif terbesar $d$ yang memenuhi invers $b$ modulo $c$?

## Hint

A remainder statement modulo $5$ is a congruence modulo $5$. Collect every $x$ term on the left side, then find the inverse of $b$ modulo $c$ with the extended Euclidean algorithm.

## Solution

Two numbers have the same remainder on division by $5$ exactly when they are congruent modulo $5$. This gives

$$
\begin{aligned}
7x + 4 &\equiv 2x + 7 \pmod{5} \\
7x - 2x &\equiv 7 - 4 \pmod{5} \\
5x &\equiv 3 \pmod{5}
\end{aligned}
$$

Matching with $ax \equiv b \pmod{c}$ gives $a = 5$, $b = 3$, and $c = 5$.

To invert $b = 3$ modulo $c = 5$, run the Euclidean algorithm on $5$ and $3$:

$$
\begin{aligned}
5 &= 3 \cdot 1 + 2 \\
3 &= 2 \cdot 1 + 1
\end{aligned}
$$

Then back-substitute:

$$
\begin{aligned}
1 &= 3 - 2 \\
&= 3 - (5 - 3) \\
&= 3 \cdot 2 + 5 \cdot (-1)
\end{aligned}
$$

Reducing modulo $5$ gives $3 \cdot 2 \equiv 1 \pmod{5}$, so the inverse of $3$ modulo $5$ is $2$. Every integer congruent to $2$ modulo $5$ is also an inverse, that is $\{\ldots, -8, -3, 2, 7, \ldots\}$, and the largest negative one is $d = -3$.

The congruence $5x \equiv 3 \pmod{5}$ itself reduces to $0 \equiv 3$, which has no solution, so no $x$ satisfies the original remainder condition. The question only asks for the coefficients and for the inverse of $b$ modulo $c$, which exists because $\gcd(3, 5) = 1$.

## Rubric Notes

The source prints no point weights. Official solution's key lines, verbatim (math in KaTeX):

**p. 7:**

Bisa ditulis

$7x+4 \pmod{5} = 2x+7$

Dalam kongruensi linear maka

$$
\begin{aligned}
7x+4 &\equiv 2x+7 \pmod{5} \\
7x-2x &\equiv 7-4 \pmod{5} \\
5x &\equiv 3 \pmod{5}
\end{aligned}
$$

$a = 5$, $b = 3$, $c = 5$ (green annotations under the coefficients)

**p. 8:**

Mencari inverse $3$ modulo $5$

Dgn Euclidean $\Rightarrow$

$$
\begin{aligned}
5 &= 3 \cdot 1 + 2 \\
3 &= 2 \cdot 1 + 1
\end{aligned}
$$

Maka:

$$
\begin{aligned}
1 &= 3 - 2 \\
1 &= 3 - (5 - 3) \\
1 &= 3 \cdot (2) + 5 \cdot (-1)
\end{aligned}
$$

$\gcd(3, 5) = 1$

Berarti $3$ dikalikan $2$ mod $5$ adalah $1$.

Sesuai dgn inverse $a$ modulo $m$ adalah

$a \cdot \bar{a} \equiv 1 \pmod{m}$

Jadi, $2$ adalah inverse $3$ mod $5$

Semua bilangan yg kongruen dgn $2$ adalah merupakan inverse $3$ mod $5$

$\{\ldots, -8, -3, 2, 7, \ldots\}$

Jawaban = $-3$ (Bilangan negatif terbesar yg memenuhi $d$)

Cross-checked with SymPy: $3 \cdot 2 \equiv 1 \pmod{5}$ and $-3 \equiv 2 \pmod{5}$, while $-8 \equiv 2 \pmod{5}$ is smaller.
