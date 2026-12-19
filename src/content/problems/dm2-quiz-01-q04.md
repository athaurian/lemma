---
id: "dm2-quiz-01-q04"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 1 Matematika Diskret 2 (Semester Genap 2022/2023)"
paper_slug: "dm2-quiz-01"
question_number: 4
question_label: "4"
points: 25
language: "id"
topics:
  - "number-theory"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 1.pdf (p. 1)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 1.pdf (p. 3)"
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 1.pdf (p. 4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper is archived. The problem statement is recovered from the solution sheet, which restates it on page 1 before the worked solution."
  - "Academic year and term are printed in the source title (Semester Genap 2022/2023)."
  - "The rubric line '28(6a+2) ≡ a1 (mod 5)' has a typo, the right-hand side should be 1. rubric_typo_suspected is set and the official text is preserved in Rubric Notes."
---

## Problem

4. Suatu bilangan $x$ memenuhi ketentuan berikut:

- Jika $x$ dikali 41 dan dibagi 6, maka sisa hasil baginya adalah 4
- Jika $x$ dikali 28 dan dibagi 5, maka sisa hasil baginya adalah 1

Tentukan nilai $x$ yang memenuhi!

## Hint

Turn each condition into a linear congruence, simplify the coefficient modulo the modulus, and combine the two congruences.

## Solution

Both conditions are congruences:

$$41x \equiv 4 \pmod{6}, \qquad 28x \equiv 1 \pmod{5}.$$

For the first congruence, $41 \equiv 5 \equiv -1 \pmod{6}$. Hence $-x \equiv 4 \pmod{6}$, that is $x \equiv -4 \equiv 2 \pmod{6}$.

For the second, $28 \equiv 3 \pmod{5}$, and $3^{-1} \equiv 2 \pmod{5}$ since $3 \cdot 2 = 6 \equiv 1 \pmod{5}$. Hence $x \equiv 2 \pmod{5}$.

Since $x - 2$ is divisible by both 6 and 5, and $\gcd(6, 5) = 1$, it is divisible by 30:

$$x \equiv 2 \pmod{30}, \qquad x = 30k + 2 \text{ for } k \in \mathbb{Z}.$$

The solutions are $\{\ldots, -58, -28, 2, 32, 62, \ldots\}$.

## Rubric Notes

Point weight printed in the source: [25 poin].

Official final answer, verbatim:

- $x \equiv 2 \pmod{30}$
- nilai $x$ yang memenuhi = $\{\ldots,-58,-28,2,32,62,\ldots\}$

Key official derivation lines, verbatim:

- $41(-1)x \equiv 4(-1) \pmod{6}$, giving $x \equiv 2 \pmod{6}$ and $x = 6a + 2$
- $28(6a+2) \equiv a1 \pmod{5}$
- $168a \equiv -55 \pmod{5}$, $a \equiv 0 \pmod{5}$, $a = 5b$
- $x = 30b + 2$

[Verification Note: the line $28(6a+2) \equiv a1 \pmod{5}$ should read $28(6a+2) \equiv 1 \pmod{5}$. With $x = 6a+2$, $28x \equiv 3(6a+2) = 18a + 6 \equiv 3a + 1 \pmod{5}$, so $3a+1 \equiv 1$ gives $a \equiv 0 \pmod{5}$, matching the rubric's conclusion. Python check: $x = 2, 32, 62, -28, -58$ each satisfy $41x \bmod 6 = 4$ and $28x \bmod 5 = 1$.]
