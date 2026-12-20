---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q203"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-concepts-test"
question_number: 203
question_label: "Concepts Test 14"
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

If $f(x,y)=4x+4y$, then $|D_{\mathbf{u}}f(x,y)|\le 4$.

## Hint

The gradient is $(4,4)$, whose length is $4\sqrt{2}$.

## Solution

False. Here $\nabla f=(4,4)$ and $|\nabla f|=4\sqrt{2}$. For $\mathbf{u}=(\mathbf{i}+\mathbf{j})/\sqrt{2}$,
$$D_{\mathbf{u}}f=\frac{8}{\sqrt{2}}=4\sqrt{2}>4.$$
In general $|D_{\mathbf{u}}f|\le|\nabla f|=4\sqrt{2}$, not $4$.
