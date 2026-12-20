---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q204"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-concepts-test"
question_number: 204
question_label: "Concepts Test 15"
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
correct_choice: "T"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 682)"
rubric_files: []
has_diagram: false
---

## Problem

If $D_{\mathbf{u}}f(x,y)$ exists, then $D_{-\mathbf{u}}f(x,y)=-D_{\mathbf{u}}f(x,y)$.

## Hint

Replace $\mathbf{u}$ by $-\mathbf{u}$ in the difference quotient.

## Solution

True. By definition,
$$D_{-\mathbf{u}}f(x,y)=\lim_{h\to 0}\frac{f(x-hu,y-hv)-f(x,y)}{h}=-\lim_{h\to 0}\frac{f(x-hu,y-hv)-f(x,y)}{-h}=-D_{\mathbf{u}}f(x,y),$$
where $\mathbf{u}=(u,v)$ and the second limit is the definition of $D_{\mathbf{u}}f$ after the substitution $h\mapsto -h$.
