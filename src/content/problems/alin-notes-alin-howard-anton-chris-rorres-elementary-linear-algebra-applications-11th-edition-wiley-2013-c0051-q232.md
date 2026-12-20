---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q232"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.8, Exercise Set 1.8"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es18"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q232.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 97 / book p. 83)"
rubric_files: []
has_diagram: false
---

## Problem

A function of the form $f(x)=mx+b$ is commonly called a "linear function" because the graph of $y=mx+b$ is a line. Is $f$ a matrix transformation on $R$?

## Hint

Every matrix transformation on $R$ satisfies $T(0)=0$.

## Solution

$f$ is a matrix transformation (multiplication by the $1\times1$ matrix $[m]$) if and only if $b=0$. If $b\neq0$, then $f(0)=b\neq0$, so $f$ is not linear in the matrix-transformation sense.

## Answer

$f$ is a matrix transformation exactly when $b=0$.
