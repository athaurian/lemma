---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q94"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es93"
question_number: 10
question_label: "10"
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

If $A$ is a diagonal matrix and $k$ is a positive integer, how many flops are required to compute $A^k$?

## Hint

Powers of a diagonal matrix are computed entrywise: $(A^k)_{ii} = a_{ii}^k$.

## Solution

If $A = \operatorname{diag}(a_{11}, \dots, a_{nn})$, then $A^k = \operatorname{diag}(a_{11}^k, \dots, a_{nn}^k)$. Computing $a_{ii}^k$ by repeated multiplication takes $k-1$ multiplications, and there are $n$ diagonal entries, so $A^k$ requires
$$n(k - 1) \text{ flops}$$
(and $0$ flops when $k = 1$). The off-diagonal entries are zero and cost nothing.
