---
id: "calc2-quiz-07-q05"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 7 Kalkulus 2 (24 April 2026) - Kode B"
paper_slug: "calc2-quiz-07-b"
question_number: 2
question_label: "2B"
points: 35
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 7 Kode B.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 7 Kode B.pdf (p. 2)"
has_diagram: false
audit_notes:
  - "Rubric-only unit: no question paper exists. The Problem section is recovered from the question stem printed in the solution sheet."
  - "Kode A and Kode B are two quiz codes, filed as separate papers."
  - "Academic year and term inferred from the printed date (24 April 2026) as 2025/2026 Even."
---

## Problem

Gunakan metode pengali lagrange untuk menentukan nilai maksimum

$$f(x,y,z) = xyz$$

Dengan kendala

$$4x^2 + y^2 + 9z^2 = 36$$

## Hint

At a constrained extremum, $\nabla f = \lambda \nabla g$. Multiply the three Lagrange equations by $x$, $y$, $z$ so each left side becomes $xyz$, relate the squared coordinates, and use the constraint to pin down their common value.

## Solution

Let $g(x,y,z) = 4x^2+y^2+9z^2-36$. Because the ellipsoid $g=0$ is closed and bounded, $f = xyz$ attains a maximum on it. The Lagrange condition is $\nabla f = \lambda \nabla g$:

$$(yz,\ xz,\ xy) = \lambda (8x,\ 2y,\ 18z),$$

that is,

$$yz = 8\lambda x, \qquad xz = 2\lambda y, \qquad xy = 18\lambda z.$$

If one of $x,y,z$ were zero, then $xyz = 0$. Otherwise $x,y,z \neq 0$, and multiplying the three equations by $x$, $y$, $z$ gives

$$xyz = 8\lambda x^2 = 2\lambda y^2 = 18\lambda z^2.$$

Here $\lambda \neq 0$, so $4x^2 = y^2 = 9z^2$. Writing $m = 4x^2 = y^2 = 9z^2$, the constraint reads $m+m+m = 3m = 36$, which gives $m = 12$ and

$$x^2 = 3, \qquad y^2 = 12, \qquad z^2 = \frac{4}{3}.$$

Then $|xyz| = \sqrt{3\cdot 12\cdot \frac{4}{3}} = 4\sqrt{3}$. The value $4\sqrt{3}$ is attained at $(\sqrt{3}, \sqrt{12}, 2/\sqrt{3})$ and exceeds $0$, so the maximum is $4\sqrt{3}$.

## Rubric Notes

Point weight printed in the source: 35 points.

Official solution, transcribed from the solution sheet (math in KaTeX):

Misalkan

$$g(x,y,z) = 4x^2+y^2+9z^2-36 = 0$$

Metode lagrange memberikan

$$\nabla f = \lambda \nabla g$$

Karena

$$\nabla f = (yz, xz, xy), \quad \nabla g = (8x, 2y, 18z)$$

Maka sistem persamaannya adalah

$$yz = 8\lambda x, \quad xz = 2\lambda y, \quad xy = 18\lambda z, \quad 4x^2 + 2 + 9z^2 = 36$$

Untuk titik dengan $xyz \neq 0$, kalikan tiga persamaan pertama masing masing dengan $x$, $y$, $z$:

$$xyz = 8\lambda x^2, \quad xyz = 2\lambda y^2, \quad xyz = 18\lambda z^2$$

Akibatnya,

$$4x^2 = y^2 = 9z^2$$

Misal

$$m = 4x^2 = y^2 = 9z^2$$

Sehingga

$$4x^2 + 4 + 9z^2 = 3m = 36 \Rightarrow m = 12$$

Maka

$$x^2 = 3, \quad y^2 = 12, \quad z^2 = \frac{4}{3}$$

Jadi

$$|xyz| = \sqrt{3}\sqrt{12}\sqrt{\frac{4}{3}} = 4\sqrt{3}$$

Maka nilai maksimumnya adalah $4\sqrt{3}$

[Verification Note: SymPy confirms $|xyz| = 4\sqrt{3}$. The printed system contains "$4x^2 + 2 + 9z^2 = 36$" and later "$4x^2 + 4 + 9z^2 = 3m = 36$". Since $m = 4x^2 = y^2 = 9z^2$, both should read with $y^2$ in place of the printed $2$ and $4$, and then $3m = 36$ gives $m = 12$, $x^2 = 3$, $y^2 = 12$, $z^2 = \frac{4}{3}$.]