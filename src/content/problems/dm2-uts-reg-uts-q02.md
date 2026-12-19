---
id: "dm2-uts-reg-uts-q02"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "uts"
assessment_title: "UTS Matematika Diskret 2 (Semester Genap 2022/2023)"
paper_slug: "dm2-uts-reg-uts"
question_number: 2
question_label: "2"
points: 5
language: "id"
topics:
  - "number-theory"
difficulty: 3
question_format: "mcq"
choices:
  - key: "1"
    text: 'Jika $a \bmod m > m/2$, maka $|y| < |x|$.'
  - key: "2"
    text: 'Jika $a \bmod m < m/2$, maka $|x| > |y|$.'
  - key: "3"
    text: 'Jika $|x| = |y|$, maka $a \bmod m = m/2$.'
  - key: "4"
    text: '$y = a \bmod m - m$.'
correct_choice:
  - "1"
  - "4"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/[Reg] UTS.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE UTS attempt review (Moodle), Question 2 correct (5.00/5.00)."
  - "The source PDF draws formulas as vector outlines without a text layer. Formulas were transcribed from 300-DPI page renders."
  - "Academic year and term are from the course breadcrumb (REG - Genap 2022/2023)."
---

## Problem

Andaikan $a$ dan $m$ adalah **sembarang** bilangan bulat dengan $m > 0$ dan $m$ **genap**. Kemudian, $x$ dan $y$ adalah dua bilangan bulat yang memenuhi $x \equiv y \equiv a \pmod{m}$ serta $-m \le x < 0 \le y < m$. Mana sajakah yang **tidak benar** dari pernyataan-pernyataan berikut?

Select one or more:

1. Jika $a \bmod m > m/2$, maka $|y| < |x|$.
2. Jika $a \bmod m < m/2$, maka $|x| > |y|$.
3. Jika $|x| = |y|$, maka $a \bmod m = m/2$.
4. $y = a \bmod m - m$.

## Hint

Write $r = a \bmod m$. The intervals $-m \le x < 0$ and $0 \le y < m$ each have length $m$, so they contain exactly one representative of the class of $a$: $y = r$ and $x = r - m$. Compare $|x| = m - r$ with $|y| = r$.

## Solution

Let $r = a \bmod m$, so $0 \le r < m$. A complete residue system modulo $m$ meets each interval of length $m$ exactly once, so the representatives in the given intervals are forced: $y = r$ and $x = r - m$. Hence $|y| = r$ and $|x| = m - r$.

1. If $r > m/2$, then $|x| = m - r < r = |y|$, so the claimed $|y| < |x|$ is false. **Tidak benar**.
2. If $r < m/2$, then $|x| = m - r > r = |y|$. **Benar**.
3. If $|x| = |y|$, then $m - r = r$, that is $r = m/2$. **Benar**.
4. $y = r$, while $a \bmod m - m = r - m < 0 \le y$. **Tidak benar**.

The statements that are not true are 1 and 4.

## Rubric Notes

Point weight printed in the source: 5.00, attempt scored 5.00/5.00 (Question 2, state Correct).

Official correct answers, verbatim from the review:

- Jika $a \bmod m > m/2$, maka $|y| < |x|$.
- $y = a \bmod m - m$.

Re-checked by brute force in Python over even $m$ and many values of $a$: only statements 1 and 4 can fail, statements 2 and 3 always hold.
