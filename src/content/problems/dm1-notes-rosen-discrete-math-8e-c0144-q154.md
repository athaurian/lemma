---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q154"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 28
question_label: "28"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 185)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

28. Show that the function $f(x) = e^x$ from the set of real numbers to the set of real numbers is not invertible, but if the codomain is restricted to the set of positive real numbers, the resulting function is invertible.

## Hint

Invertibility of $f : X \to Y$ means $f$ is one-to-one and onto $Y$. Is $e^x$ onto $\mathbb{R}$? What is its inverse on the positive reals?

## Solution

$f : \mathbb{R} \to \mathbb{R}$, $f(x) = e^x$, is one-to-one (strictly increasing) but not onto: $e^x > 0$ for all $x$, so no negative number (nor 0) is a value. Hence it is not invertible as a function to $\mathbb{R}$.

With codomain $\mathbb{R}^+ = (0, \infty)$, $e^x$ is still one-to-one and now onto (for any $y > 0$ there is $x = \ln y$ with $e^x = y$). So the restricted function is a bijection, hence invertible, with inverse $\ln$.

(Note: restricting the domain instead of the codomain would also work: $e^x$ on $\mathbb{R}$ with codomain $\mathbb{R}^+$.)
