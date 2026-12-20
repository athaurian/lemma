---
id: "alin-npc-lk-01-q01"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 1 - Sistem Persamaan Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-01"
question_number: 1
question_label: "1"
points: 5
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/LK/LK1/LK01_SPL_Februari2026.pdf (p. 1)"
  - "npc-guide/semester-2/Alin/LK/LK1/LK01_SPL_Februari2026.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan apakah persamaan-persamaan berikut merupakan persamaan linear? Jika bukan merupakan persamaan linear, jelaskan alasannya secara singkat.

a. $z = 1$

b. $xz - y = 1$

c. $2x + e^2 z = y$

d. $\frac{2}{x} + \frac{13}{y} = 7$

e. $\ln(7^y) + \ln(2^x) = 10$

f. $\frac{x}{2\sqrt{7}} = y + \frac{z}{4}$

## Hint

A linear equation has the form $a_1x_1 + \cdots + a_nx_n = b$ with constant coefficients. Look for a product of two unknowns or an unknown in a denominator, and remember that a coefficient may be any fixed number such as $e^2$ or $\ln 7$.

## Solution

A linear equation in the unknowns $x_1, \dots, x_n$ is an equation that can be written as $a_1x_1 + \cdots + a_nx_n = b$, where every $a_i$ and $b$ is a constant and every unknown appears only to the first power.

a. $z = 1$ **is linear**: $0 \cdot x + 0 \cdot y + 1 \cdot z = 1$.

b. $xz - y = 1$ **is not linear**: the product $xz$ of two unknowns is a second-degree term.

c. $2x + e^2 z = y$ **is linear**: it is $2x - y + e^2z = 0$, and $e^2$ is only a constant coefficient.

d. $\frac{2}{x} + \frac{13}{y} = 7$ **is not linear**: the unknowns are in denominators, that is $2x^{-1} + 13y^{-1} = 7$.

e. $\ln(7^y) + \ln(2^x) = 10$ **is linear**: by $\ln(a^u) = u\ln a$ it is $x\ln 2 + y\ln 7 = 10$, with constant coefficients $\ln 2$ and $\ln 7$.

f. $\frac{x}{2\sqrt{7}} = y + \frac{z}{4}$ **is linear**: it is $\frac{1}{2\sqrt{7}}x - y - \frac{1}{4}z = 0$.

So a, c, e and f are linear equations, while b and d are not.
