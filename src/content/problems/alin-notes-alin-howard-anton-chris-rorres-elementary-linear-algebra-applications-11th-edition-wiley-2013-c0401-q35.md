---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.6 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex66"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 413 / book p. 399)"
rubric_files: []
has_diagram: false
---

## Problem

10. What is the Fourier series of $\sin(3x)$?

## Hint

$\sin 3x$ is already a trigonometric polynomial. Read off its coefficients from the definition of the Fourier coefficients.

## Solution

$\sin 3x$ is already a trigonometric polynomial, so its Fourier series is itself:
$$\sin 3x = \sin 3x.$$
Indeed $b_3 = \frac{1}{\pi}\int_0^{2\pi}\sin^2 3x\,dx = 1$, while all other coefficients vanish by orthogonality.
