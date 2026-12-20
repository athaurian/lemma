---
id: "calc2-ik22-cp-06b-q21"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 21
question_label: "B1"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q21.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06B - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Bagian A and Bagian B both restart numbering at 1. Ids run q01-q40 in reading order and question_label prefixes the printed number with its section letter."
  - "Academic year and term inferred from the printed date (11-14 Mei 2023) as 2022/2023 Even."
---

## Problem

Gunakan metode Lagrange multipliers untuk mencari nilai maksimum dan minimum dari fungsi yang diberikan dengan memenuhi batasan yang diberikan.

$$f(x,y) = x^{2} + y^{2}; \qquad xy = 1$$

## Hint

Form $L = f - \lambda g$ and solve $L_x = L_y = 0$ together with the constraint. Remember that the constraint has two branches.

## Solution

Set up

$$L = x^{2} + y^{2} - \lambda(xy - 1).$$

The Lagrange equations are

$$2x - \lambda y = 0, \qquad 2y - \lambda x = 0, \qquad xy = 1.$$

Multiplying the first equation by $x$ and the second by $y$ gives $2x^{2} = \lambda xy = \lambda$ and $2y^{2} = \lambda$, so $x^{2} = y^{2}$ and hence $y = \pm x$.

With $y = x$, the constraint gives $x^{2} = 1$, so the candidate points are $(1,1)$ and $(-1,-1)$, where $f = 2$. With $y = -x$, the constraint becomes $-x^{2} = 1$, which has no real solution.

The value $2$ is the minimum because $x^{2} + y^{2} \ge 2|xy| = 2$. There is no maximum: along $y = \frac{1}{x}$, $f = x^{2} + \frac{1}{x^{2}} \to \infty$ as $x \to \infty$.