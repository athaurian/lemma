---
id: "dm2-uts-reg-uts-q07"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "uts"
assessment_title: "UTS Matematika Diskret 2 (Semester Genap 2022/2023)"
paper_slug: "dm2-uts-reg-uts"
question_number: 7
question_label: "7"
points: 5
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "mcq"
choices:
  - key: "1"
    text: '$H(x) = d\sum_{n=0}^{\infty}(n+1)x^n$'
  - key: "2"
    text: '$H(x) - G(x) = d$'
  - key: "3"
    text: '$H(x) = \frac{G(x)}{1-x}$'
  - key: "4"
    text: '$G(x) = \sum_{n=0}^{\infty}(d+cn)x^n$'
correct_choice:
  - "1"
  - "2"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/[Reg] UTS.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE UTS attempt review (Moodle), Question 7 partially correct (3.75/5.00)."
  - "The source PDF draws formulas as vector outlines without a text layer. Formulas were transcribed from 300-DPI page renders."
  - "Academic year and term are from the course breadcrumb (REG - Genap 2022/2023)."
---

## Problem

Andaikan barisan $\{a_n\}$ memenuhi relasi rekurensi berikut dengan $c$ dan $d$ bilangan bulat tertentu.

$$a_n = a_{n-1} + c, \quad \text{untuk } n > 0$$

$$a_0 = d.$$

Kemudian, barisan $\{b_n\}$ memenuhi relasi rekurensi

$$b_n = b_{n-1} + a_n \quad \text{untuk } n > 0$$

$$b_0 = a_0$$

Misalkan $G(x)$ dan $H(x)$ masing-masing adalah fungsi pembangkit untuk barisan $\{a_n\}$ dan $\{b_n\}$. Maka, mana sajakah pernyataan yang **tidak benar** tentang $G(x)$ dan $H(x)$?

Select one or more:

1. $H(x) = d\sum_{n=0}^{\infty}(n+1)x^n$
2. $H(x) - G(x) = d$
3. $H(x) = \frac{G(x)}{1-x}$
4. $G(x) = \sum_{n=0}^{\infty}(d+cn)x^n$

## Hint

Solve the first recurrence in closed form, $a_n = d + cn$, write both generating functions as power series, and use that partial sums of a sequence correspond to division by $1 - x$.

## Solution

The first recurrence is arithmetic: $a_n = d + cn$. Hence

$$G(x) = \sum_{n \ge 0} (d + cn)x^n = \frac{d}{1-x} + \frac{cx}{(1-x)^2},$$

so statement 4 is true by definition.

Since $b_n = b_{n-1} + a_n$ with $b_0 = a_0$, the sequence $\{b_n\}$ consists of the partial sums of $\{a_n\}$, which is exactly the convolution $b_n = \sum_{k=0}^{n} a_k$. Multiplying by $1 - x$ shifts the partial sums back to $a_n$, so

$$H(x) = \frac{G(x)}{1-x},$$

and statement 3 is true.

For statement 2: $H(x) - G(x) = G(x)\left(\frac{1}{1-x} - 1\right) = \frac{x\,G(x)}{1-x} = x\,H(x)$, which is not the constant $d$ (for example $d = 1$, $c = 0$ gives $xH(x) = \sum_{n \ge 1} (n+1)x^{n+1} \neq 1$). **Tidak benar**.

For statement 1: from $H = G/(1-x)$,

$$H(x) = \frac{d}{(1-x)^2} + \frac{cx}{(1-x)^3} = d\sum_{n \ge 0}(n+1)x^n + c\sum_{n \ge 0}\binom{n+2}{2}x^{n+1},$$

which equals $d\sum (n+1)x^n$ only when $c = 0$. Since $c$ is an arbitrary integer, the claimed identity fails. **Tidak benar**.

The statements that are not true are 1 and 2.

## Rubric Notes

Point weight printed in the source: 5.00, attempt scored 3.75/5.00 (Question 7, state Partially correct).

Official correct answers, verbatim from the review:

- $H(x) - G(x) = d$
- $H(x) = d\sum_{n=0}^{\infty}(n+1)x^n$

Re-checked with sympy for several values of $c$ and $d$: statements 3 and 4 are identities, while statement 1 fails whenever $c \neq 0$ and statement 2 fails unless $c = d = 0$.
