---
id: "dm2-uts-reg-uts-q05"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "uts"
assessment_title: "UTS Matematika Diskret 2 (Semester Genap 2022/2023)"
paper_slug: "dm2-uts-reg-uts"
question_number: 5
question_label: "5"
points: 5
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "mcq"
choices:
  - key: "1"
    text: '$(ab)^p \equiv ab \pmod{p}$.'
  - key: "2"
    text: '$a^{p-1}b^p \equiv 1 \pmod{p}$ jika $p$ tidak membagi $a$.'
  - key: "3"
    text: '$pa^p \equiv a \pmod{p}$.'
  - key: "4"
    text: '$a^{p^2} \equiv a \pmod{p}$.'
correct_choice:
  - "2"
  - "3"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/[Reg] UTS.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE UTS attempt review (Moodle), Question 5 correct (5.00/5.00)."
  - "The source PDF draws formulas as vector outlines without a text layer. Formulas were transcribed from 300-DPI page renders."
  - "Academic year and term are from the course breadcrumb (REG - Genap 2022/2023)."
  - "Option 4 has no terminal period in the review. A period is added so the option list is punctuated uniformly."
---

## Problem

Jika $p$ adalah bilangan prima ganjil, serta $a$ dan $b$ adalah bilangan bulat positif, maka, mana sajakah di antara pernyataan-pernyataan berikut yang **tidak benar**?

Select one or more:

1. $(ab)^p \equiv ab \pmod{p}$.
2. $a^{p-1}b^p \equiv 1 \pmod{p}$ jika $p$ tidak membagi $a$.
3. $pa^p \equiv a \pmod{p}$.
4. $a^{p^2} \equiv a \pmod{p}$.

## Hint

Use Fermat's little theorem, $a^p \equiv a \pmod p$ for every integer $a$ (and $a^{p-1} \equiv 1$ when $p \nmid a$), and reduce each side separately.

## Solution

Fermat's little theorem gives $m^p \equiv m \pmod p$ for every integer $m$.

1. $(ab)^p \equiv ab \pmod p$ directly. **Benar**.
2. $a^{p-1} \equiv 1$ and $b^p \equiv b$, so $a^{p-1}b^p \equiv b \pmod p$, which is not always 1. Counterexample: $p = 3$, $a = 1$, $b = 2$ gives $1 \cdot 8 = 8 \equiv 2$. **Tidak benar**.
3. $pa^p \equiv 0 \pmod p$, which equals $a$ only when $p \mid a$. Counterexample: $p = 3$, $a = 1$ gives $3 \not\equiv 1$. **Tidak benar**.
4. $a^{p^2} = (a^p)^p \equiv a^p \equiv a \pmod p$. **Benar**.

The statements that are not true are 2 and 3.

## Rubric Notes

Point weight printed in the source: 5.00, attempt scored 5.00/5.00 (Question 5, state Correct).

Official correct answers, verbatim from the review:

- $pa^p \equiv a \pmod{p}$.
- $a^{p-1}b^p \equiv 1 \pmod{p}$ jika $p$ tidak membagi $a$.

Re-checked in Python for several odd primes with $1 \le a, b < 40$: statements 1 and 4 always held, and counterexamples confirmed statements 2 and 3 as false.
