---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q41"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 41
question_label: "Exercise 41"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 572 / book p. 551)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: "Exercise 40"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q40"
---

## Problem

(Calculus required) Let $\{C_n\}$ be the sequence of Catalan numbers, that is, the solution to the recurrence relation $C_n = \sum_{k=0}^{n-1} C_kC_{n-k-1}$ with $C_0 = C_1 = 1$ (see Example 5 in Section 8.1).

a) Show that if $G(x)$ is the generating function for the sequence of Catalan numbers, then $xG(x)^2 - G(x) + 1 = 0$. Conclude (using the initial conditions) that $G(x) = (1 - \sqrt{1 - 4x})/(2x)$.

b) Use Exercise 40 to conclude that
$$G(x) = \sum_{n=0}^{\infty} \frac{1}{n+1}\binom{2n}{n}x^n,$$
so that
$$C_n = \frac{1}{n+1}\binom{2n}{n}.$$

c) Show that $C_n \ge 2^{n-1}$ for all positive integers $n$.

## Hint

For (a) square $G$ and use the convolution in the recurrence. For (b) expand $\sqrt{1 - 4x} = (1 - 4x)\,(1 - 4x)^{-1/2}$ with Exercise 40. For (c) use $C_{n+1}/C_n = 2(n+1)(2n+1)/(n+2)^2$ and induction.

## Solution

a) The coefficient of $x^n$ in $G(x)^2$ is $\sum_{k=0}^{n} C_kC_{n-k}$. Hence the coefficient of $x^n$ in $xG(x)^2$ for $n \ge 1$ is $\sum_{k=0}^{n-1}C_kC_{n-1-k} = C_n$ by the recurrence. Therefore
$$xG(x)^2 = G(x) - C_0 = G(x) - 1,$$
that is, $xG(x)^2 - G(x) + 1 = 0$. Solving the quadratic in $G$:
$$G(x) = \frac{1 \pm \sqrt{1 - 4x}}{2x}.$$
Since $G(x) \to C_0 = 1$ as $x \to 0$, and $\dfrac{1 - \sqrt{1-4x}}{2x} \to 1$ while $\dfrac{1 + \sqrt{1-4x}}{2x} \to \infty$, we must take
$$G(x) = \frac{1 - \sqrt{1 - 4x}}{2x}.$$

b) From Exercise 40, $(1 - 4x)^{-1/2} = \sum_{n \ge 0}\binom{2n}{n}x^n$. Then
$$\sqrt{1 - 4x} = (1 - 4x)(1 - 4x)^{-1/2} = \left(\sum_{n \ge 0}\binom{2n}{n}x^n\right) - 4x\left(\sum_{n \ge 0}\binom{2n}{n}x^n\right).$$
For $n \ge 1$ the coefficient of $x^n$ in $\sqrt{1-4x}$ is $\binom{2n}{n} - 4\binom{2n-2}{n-1}$. Therefore
$$G(x) = \frac{1}{2x}\sum_{n \ge 1}\left[4\binom{2n-2}{n-1} - \binom{2n}{n}\right]x^n = \sum_{n \ge 1}\frac{1}{2}\left[4\binom{2n-2}{n-1} - \binom{2n}{n}\right]x^{n-1}.$$
Since $\binom{2n}{n} = \dfrac{2n(2n-1)}{n^2}\binom{2n-2}{n-1} = \dfrac{2(2n-1)}{n}\binom{2n-2}{n-1}$, the bracket equals
$$\binom{2n-2}{n-1}\left(4 - \frac{2(2n-1)}{n}\right) = \binom{2n-2}{n-1}\cdot\frac{2}{n},$$
so the coefficient of $x^{n-1}$ is $\dfrac{1}{n}\binom{2n-2}{n-1} = \dfrac{1}{n+1}\binom{2n}{n}$. Hence $C_n = \dfrac{1}{n+1}\binom{2n}{n}$.

c) The ratio of consecutive Catalan numbers is
$$\frac{C_{n+1}}{C_n} = \frac{2(n+1)(2n+1)}{(n+2)^2}.$$
For $n \ge 3$ this is at least $2$, because $(n+1)(2n+1) - (n+2)^2 = n^2 - n - 3 \ge 0$. The base cases hold: $C_1 = 1 = 2^0$, $C_2 = 2 \ge 2^1$, $C_3 = 5 \ge 2^2$. Hence by induction $C_n \ge 2^{n-1}$ for all $n \ge 1$.
