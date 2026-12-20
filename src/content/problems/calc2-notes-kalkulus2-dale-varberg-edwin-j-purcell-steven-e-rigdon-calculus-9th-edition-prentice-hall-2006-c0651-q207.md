---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q207"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-concepts-test"
question_number: 207
question_label: "Concepts Test 18"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "F"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 682)"
rubric_files: []
has_diagram: false
---

## Problem

If $f(x,y)$ attains its maximum value at an interior point $(x_0,y_0)$ of $S$, then $\nabla f(x_0,y_0)=\mathbf{0}$.

## Hint

Consider a function with a sharp peak, where the gradient does not exist.

## Solution

False without a differentiability hypothesis. For $f(x,y)=-\sqrt{x^{2}+y^{2}}$ on $S=\{x^{2}+y^{2}\le 1\}$, the maximum is $0$, attained at the interior point $(0,0)$, but $f$ is not differentiable there and $\nabla f(0,0)$ does not exist. The critical point theorem says that an interior extremum is a stationary point or a singular point. If $f$ is differentiable at the point, then indeed $\nabla f(x_0,y_0)=\mathbf{0}$.
