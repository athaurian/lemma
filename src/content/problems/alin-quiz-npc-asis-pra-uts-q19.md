---
id: "alin-quiz-npc-asis-pra-uts-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Asistensi Pra-UTS"
paper_slug: "alin-quiz-npc-asis-pra-uts"
question_number: 19
question_label: "Esai 1"
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/Asis Pra UTS.pdf (p. 23-26)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Google Slides export. The proof is developed over four slides (p. 23-26), with Venn diagrams for the closure steps."
  - "No academic year or term is printed in the deck. Both are recorded as Unknown."
---

## Problem

1. Buktikan bahwa $A$ dan $B$ adalah subruang $V$, maka $A \cap B$ juga merupakan subruang

## Hint

Show that $A \cap B$ is nonempty and closed under addition and scalar multiplication. An element of $A \cap B$ belongs to both $A$ and $B$, so each closure property can be used twice.

## Solution

Assume $A$ and $B$ are subspaces of a vector space $V$ over a field $F$.

1. Nonempty. Every subspace contains the zero vector, which lies in both $A$ and $B$ and makes $A \cap B$ nonempty.
2. Closed under addition. For $u, w \in A \cap B$, both vectors lie in $A$ and in $B$, and each subspace contains $u + w$, so $u + w \in A \cap B$.
3. Closed under scalar multiplication. For $u \in A \cap B$ and $k \in F$, the vector $ku$ lies in $A$ and in $B$, so $ku \in A \cap B$.

By the subspace criterion, $A \cap B$ is a subspace of $V$. $\blacksquare$

The same argument applies to the intersection of any family of subspaces.
