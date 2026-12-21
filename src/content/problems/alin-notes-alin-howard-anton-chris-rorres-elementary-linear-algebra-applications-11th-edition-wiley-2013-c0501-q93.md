---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q93"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es93"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 528 / book p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-10, $A$ and $B$ are $n \times n$ matrices and $c$ is a real number.

How many flops are required to compute $AB$?

## Hint

Each entry of $AB$ is a dot product of length $n$.

## Solution

Each entry $(AB)_{ij} = \sum_{k=1}^n a_{ik}b_{kj}$ costs $n$ multiplications and $n-1$ additions, so $2n - 1$ flops. There are $n^2$ entries, hence
$$n^2(2n - 1) = 2n^3 - n^2 \text{ flops}.$$
