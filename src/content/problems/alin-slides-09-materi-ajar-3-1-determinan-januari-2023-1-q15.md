---
id: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Determinan (Materi Ajar 3_1, Jan 2023)"
paper_slug: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1"
question_number: 15
question_label: "Bahan diskusi"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/09_Materi Ajar 3_1 Determinan Januari 2023 (1).pdf (p. 44)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Discussion prompts rather than a numbered exercise, kept because each asks for an explicit explanation."
---

## Problem

Bahan diskusi:

**1.** Jelaskan mengapa determinan matriks dengan dua kolom identik (atau dua baris identik) adalah nol.

**2.** Bagaimana determinan matriks yang baris pertamanya merupakan dua kali baris kedua?

**3.** Semua teorema tentang determinan, jika semua kata baris diganti dengan kolom maka teorema tetap berlaku. Jelaskan.

## Hint

Use the row-operation properties: swapping two rows changes the sign, multiplying a row by $k$ multiplies the determinant by $k$, and adding a multiple of one row to another leaves it unchanged. For part 3 use $\det(A^T) = \det(A)$.

## Solution

1. Suppose rows $i$ and $j$ of $A$ are identical. Swapping them produces the same matrix $A$, but a row swap changes the sign of the determinant, so $\det(A) = -\det(A)$, which forces $\det(A) = 0$. Equivalently, in the combinatorial definition every signed elementary product cancels with the product obtained by exchanging the two corresponding column indices, because the two products are equal and their permutations differ by one transposition (opposite parity). For identical columns the same argument works with column swaps, or apply the result to $A^T$ and use $\det(A^T) = \det(A)$.

2. If row 1 is twice row 2, then by the row-scaling property $\det(A) = 2 \det(A')$, where $A'$ is obtained from $A$ by replacing row 1 with row 2. Now $A'$ has two identical rows (rows 1 and 2), so $\det(A') = 0$ by part 1, hence $\det(A) = 0$. More generally, a matrix whose rows are linearly dependent has determinant zero.

3. Transposition exchanges rows and columns entrywise, $(A^T)_{ij} = a_{ji}$, and $\det(A^T) = \det(A)$. Given a theorem stated in terms of rows, apply it to $A^T$: the row statement for $A^T$ becomes the column statement for $A$, and the determinant value is the same. For example, "swapping two rows changes the sign" for $A^T$ says "swapping two columns changes the sign" for $A$, because the columns of $A$ are the rows of $A^T$. This is why every row theorem has a column twin.
