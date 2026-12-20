---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q292"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 23
question_label: "14.1 Exercise 23"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 743)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $\mathbf{F}(x,y,z) = f(r)\mathbf{r}$, where $r = \|\mathbf{r}\| = \sqrt{x^2+y^2+z^2}$ and $f$ is a differentiable scalar function (except possibly at $r = 0$). Show that $\operatorname{curl} \mathbf{F} = \mathbf{0}$ (except at $r = 0$).

Hint: First show that $\operatorname{grad} f = f'(r)\mathbf{r}/r$ and then apply Problem 20d.

## Hint

Apply the chain rule to $f(r)$ and use Problem 20(d) with $\mathbf{F} = \mathbf{r}$.

## Solution

By the chain rule, $\operatorname{grad} f = f'(r)\operatorname{grad} r = f'(r)\,\mathbf{r}/r$.

Now $\mathbf{F} = f\mathbf{r}$ with $\mathbf{r} = x\mathbf{i} + y\mathbf{j} + z\mathbf{k}$. Applying Problem 20(d) with the role of $\mathbf{F}$ played by $\mathbf{r}$,
$$\operatorname{curl}(f\mathbf{r}) = f\,\operatorname{curl}\mathbf{r} + \operatorname{grad} f \times \mathbf{r}.$$
But $\operatorname{curl}\mathbf{r} = \mathbf{0}$, and
$$\operatorname{grad} f \times \mathbf{r} = \frac{f'(r)}{r}\,\mathbf{r}\times\mathbf{r} = \mathbf{0}.$$
Hence $\operatorname{curl}\mathbf{F} = \mathbf{0}$ wherever $f'(r)$ and $f$ are defined, that is for $r \neq 0$.
