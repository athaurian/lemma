---
id: "calc1-uas-2024-q02"
course: "calc1"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2024/2025)"
paper_slug: "calc1-uas-2024"
question_number: 2
question_label: "2"
points: 10
language: "id"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2024-q02.py"
source_files:
  - "calc_01/exams/uas-2024/uas_2024_soal.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan nilai $r$ dan $s$ sehingga persamaan berikut benar. Nyatakan $r$ dan $s$ dalam $p$, $q$, $k$.

$$\int_p^q f(x)\, dx = \int_r^s f(x+k)\, dx.$$

## Hint

Apply the substitution $u = x + k$ to the right-hand integral and compare its limits with those on the left.

## Solution

Substitute $u = x + k$ in the right-hand side, so $du = dx$. The limits become $u = r + k$ and $u = s + k$, and

$$\int_r^s f(x+k)\, dx = \int_{r+k}^{s+k} f(u)\, du.$$

For this to equal $\int_p^q f(x)\, dx$ for every integrable $f$, the integration limits must coincide:

$$r + k = p, \qquad s + k = q.$$

Solving for $r$ and $s$:

$$r = \boxed{p - k}, \qquad s = \boxed{q - k}.$$

Equivalently, the graph of $f(x+k)$ is the graph of $f$ moved $k$ units to the left, so we shift the interval of integration $k$ units to the left as well.
