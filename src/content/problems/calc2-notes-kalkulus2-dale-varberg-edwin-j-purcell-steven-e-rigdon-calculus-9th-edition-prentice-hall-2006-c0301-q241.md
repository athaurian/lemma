---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q241"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 6, Review and Preview Problems (Ch. 5 to Ch. 6)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-preview"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q241.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 333)"
rubric_files: []
has_diagram: false
---

## Problem

For the triangles shown in Problems 17-20, find all of the following in terms of $x$: $\sin \theta$, $\cos \theta$, $\tan \theta$, $\cot \theta$, $\sec \theta$, and $\csc \theta$.

## Hint

Read the triangle for Problem 17: the leg adjacent to $\theta$ is $1$ and the hypotenuse is $x$, so the opposite leg follows from the Pythagorean theorem.

## Solution

The triangle for Problem 17 is right-angled with $\theta$ at the left vertex. The leg adjacent to $\theta$ has length $1$ and the hypotenuse has length $x$. The opposite leg is
$$\sqrt{x^2 - 1}, \quad x > 1.$$
Using the right-triangle definitions,
$$\sin \theta = \frac{\sqrt{x^2-1}}{x}, \quad \cos \theta = \frac{1}{x}, \quad \tan \theta = \sqrt{x^2-1},$$
$$\cot \theta = \frac{1}{\sqrt{x^2-1}}, \quad \sec \theta = x, \quad \csc \theta = \frac{x}{\sqrt{x^2-1}}.$$
As a check, $\sin^2\theta + \cos^2\theta = \frac{x^2-1}{x^2} + \frac{1}{x^2} = 1$.

$$\boxed{\sin\theta = \frac{\sqrt{x^2-1}}{x},\ \cos\theta = \frac{1}{x},\ \tan\theta = \sqrt{x^2-1},\ \cot\theta = \frac{1}{\sqrt{x^2-1}},\ \sec\theta = x,\ \csc\theta = \frac{x}{\sqrt{x^2-1}}}$$
