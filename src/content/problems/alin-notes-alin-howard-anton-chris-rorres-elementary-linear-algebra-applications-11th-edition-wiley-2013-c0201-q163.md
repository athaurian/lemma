---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q163"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 163
question_label: "11"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 228)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A24, Answers to Exercises)"
has_diagram: false
---

## Problem

(a) Show that the set $W$ of all polynomials in $P_2$ such that $p(1) = 0$ is a subspace of $P_2$.

(b) Make a conjecture about the dimension of $W$.

(c) Confirm your conjecture by finding a basis for $W$.

## Hint

The condition $p(1) = 0$ is a single linear equation on the three coefficients $a_0 + a_1 + a_2 = 0$.

## Solution

(a) If $p(1) = q(1) = 0$, then $(p + q)(1) = 0$ and $(kp)(1) = kp(1) = 0$, and the zero polynomial lies in $W$. Hence $W$ is a subspace of $P_2$.

(b) Since $p(1) = 0$ means $a_0 + a_1 + a_2 = 0$, one linear constraint is imposed on three coefficients, so the conjecture is $\dim W = 2$.

(c) A polynomial with $p(1) = 0$ satisfies $a_0 = -a_1 - a_2$, so
$$p(x) = a_1(x - 1) + a_2(x^2 - 1).$$
The polynomials $x - 1$ and $x^2 - 1$ span $W$ and are linearly independent, so they form a basis and $\dim W = 2$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 11. (b) Dimension: $2$
