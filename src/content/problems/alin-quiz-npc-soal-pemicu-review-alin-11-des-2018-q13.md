---
id: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q13"
course: "alin"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Review Topik Bahasan Aljabar Linear (11 Desember 2018)"
paper_slug: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018"
question_number: 13
question_label: "13"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Soal Pemicu Review Alin 11 Des 2018.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No year or term line is printed; 2018/2019 and Odd are inferred from the printed date 11 Desember 2018."
---

## Problem

Tentukan persamaan garis lurus yang paling sesuai menyajikan kecenderungan data berikut ini $(2, 3)$, $(3, 2)$, $(5, 1)$, dan $(6, 0)$.

## Hint

Fit $y = a + bx$ by least squares: solve the normal equations built from $\sum 1$, $\sum x$, $\sum x^2$ and $\sum y$, $\sum xy$.

## Solution

Write the line as $y = a + bx$. For the four points

$$\sum x_i = 2 + 3 + 5 + 6 = 16, \qquad \sum y_i = 3 + 2 + 1 + 0 = 6,$$

$$\sum x_i^2 = 4 + 9 + 25 + 36 = 74, \qquad \sum x_iy_i = 6 + 6 + 5 + 0 = 17.$$

The normal equations for $y = a + bx$ are

$$\begin{cases} na + b\sum x_i = \sum y_i \\ a\sum x_i + b\sum x_i^2 = \sum x_iy_i \end{cases} \quad \Longrightarrow \quad \begin{cases} 4a + 16b = 6 \\ 16a + 74b = 17 \end{cases}$$

From the first equation $a = \tfrac{3}{2} - 4b$. Substituting:

$$16\left(\tfrac{3}{2} - 4b\right) + 74b = 17 \ \Longrightarrow\ 24 - 64b + 74b = 17 \ \Longrightarrow\ 10b = -7,$$

so $b = -\tfrac{7}{10}$ and $a = \tfrac{3}{2} + \tfrac{28}{10} = \tfrac{43}{10}$. The best-fitting line is

$$\boxed{y = \frac{43}{10} - \frac{7}{10}x}.$$

The predicted values are $2.9$, $2.2$, $0.8$, $0.1$, and the residuals $0.1$, $-0.2$, $0.2$, $-0.1$ sum to zero.