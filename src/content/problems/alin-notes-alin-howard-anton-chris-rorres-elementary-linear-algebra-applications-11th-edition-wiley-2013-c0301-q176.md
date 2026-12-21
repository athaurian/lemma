---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q176"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.4, Exercise Set 5.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es54"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 344 / book p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

Show that every solution of $y' = ay$ has the form $y = ce^{ax}$.

[Hint: Let $y = f(x)$ be a solution of the equation, and show that $f(x)e^{-ax}$ is constant.]

## Hint

Follow the hint: multiply the solution by the integrating factor $e^{-ax}$ and differentiate the product. The derivative vanishes, so the product is constant.

## Solution

Let $y = f(x)$ be a solution, so that
$$f'(x) = af(x) \quad \text{for every } x.$$
Define
$$g(x) = f(x)e^{-ax}.$$
By the product rule and the equation $f' = af$,
$$g'(x) = f'(x)e^{-ax} - af(x)e^{-ax} = \big(f'(x) - af(x)\big)e^{-ax} = 0.$$
A function whose derivative is zero on $(-\infty, \infty)$ is constant (by the mean value theorem), so $g(x) = c$ for some constant $c$. Therefore
$$f(x) = ce^{ax}.$$
Conversely, every function of this form is a solution, because $y' = ace^{ax} = a(ce^{ax}) = ay$. Hence the general solution of $y' = ay$ is exactly $y = ce^{ax}$.