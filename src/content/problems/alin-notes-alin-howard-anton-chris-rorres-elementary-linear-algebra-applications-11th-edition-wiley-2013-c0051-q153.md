---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q153"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es16"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 81 / book p. 67)"
rubric_files: []
has_diagram: false
---

## Problem

Let $A\mathbf{x}=0$ be a homogeneous system of $n$ linear equations in $n$ unknowns, and let $Q$ be an invertible $n\times n$ matrix. Prove that $A\mathbf{x}=0$ has only the trivial solution if and only if $(QA)\mathbf{x}=0$ has only the trivial solution.

## Hint

Multiply by $Q^{-1}$ to pass between the two systems.

## Solution

If $A\mathbf{x}=0$, then multiplying on the left by $Q$ gives $(QA)\mathbf{x}=Q0=0$. Conversely, if $(QA)\mathbf{x}=0$, multiplying on the left by $Q^{-1}$ gives $A\mathbf{x}=Q^{-1}0=0$. Thus the two systems have exactly the same solution set, so one has only the trivial solution exactly when the other does.
