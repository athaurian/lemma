---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q137"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps147"
question_number: 20
question_label: "14.7 Exercise 20"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 782)"
rubric_files: []
has_diagram: false
---

## Problem

Show that
$$\oint_{\partial S} (f\nabla g)\cdot\mathbf{T}\,ds = \iint_S (\nabla f \times \nabla g)\cdot\mathbf{n}\,dS$$

## Hint

Apply Stokes's Theorem and the identity $\operatorname{curl}(f\nabla g) = \nabla f \times \nabla g$.

## Solution

By Stokes's Theorem,
$$\oint_{\partial S}(f\nabla g)\cdot\mathbf{T}\,ds = \iint_S \operatorname{curl}(f\nabla g)\cdot\mathbf{n}\,dS.$$
Using the product rule and $\operatorname{curl}(\nabla g) = \mathbf{0}$,
$$\operatorname{curl}(f\nabla g) = f\operatorname{curl}(\nabla g) + \nabla f \times \nabla g = \nabla f \times \nabla g,$$
which gives the identity.
