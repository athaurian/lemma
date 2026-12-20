---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q152"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ch14-review-sample-test"
question_number: 3
question_label: "Sample Test Problem 3"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 783)"
rubric_files: []
has_diagram: false
---

## Problem

We showed in Problem 20, Section 14.1, that
$$\operatorname{curl}(f\mathbf{F}) = f(\operatorname{curl}\mathbf{F}) + \nabla f \times \mathbf{F}$$
and in Problem 21, Section 14.3, that
$$\operatorname{curl}(\nabla f) = \mathbf{0}$$
Use these facts to show that
$$\operatorname{curl}(f\nabla f) = \mathbf{0}$$

## Hint

Apply the first identity with $\mathbf{F} = \nabla f$ and then the second.

## Solution

Apply the first identity with $\mathbf{F} = \nabla f$:
$$\operatorname{curl}(f\nabla f) = f\operatorname{curl}(\nabla f) + \nabla f \times \nabla f.$$
By the second fact $\operatorname{curl}(\nabla f) = \mathbf{0}$, and $\nabla f \times \nabla f = \mathbf{0}$ because a vector crossed with itself vanishes. Hence $\operatorname{curl}(f\nabla f) = \mathbf{0}$.
