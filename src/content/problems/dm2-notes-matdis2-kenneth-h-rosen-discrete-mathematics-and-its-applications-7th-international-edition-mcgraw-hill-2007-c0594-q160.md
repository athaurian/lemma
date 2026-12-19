---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q160"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 160
question_label: "Exercise 33"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 628 / book p. 607)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Adapt Algorithm 1 to find the reflexive closure of the transitive closure of a relation on a set with $n$ elements.

## Hint

Algorithm 1 already computes the transitive closure. Reflexivity only requires forcing the diagonal entries to $1$.

## Solution

The reflexive closure of $R^{*}$ is $R^{*} \cup \Delta$, where $\Delta = \{(a, a)\}$. Adapt Algorithm 1 by joining the identity matrix into the result:

1. Set $B := M_R$ and $A := B$.
2. For $i = 2$ to $n$: set $A := A \odot M_R$ and then $B := B \lor A$.
3. Return $B \lor I_n$.

Equivalently, replace $M_R$ by $M_R \lor I_n$ everywhere in Algorithm 1, that is, set $B := M_R \lor I_n$ and $A := B$ before the loop and keep multiplying by $M_R \lor I_n$. The algorithm then computes the transitive closure of $R \cup \Delta$, and

$$(R \cup \Delta)^{*} = R^{*} \cup \Delta,$$

because a path in $R \cup \Delta$ either uses at least one edge of $R$, in which case it is a path in $R$, or consists only of loops, in which case its endpoints coincide. Both adaptations output exactly $M_{R^{*} \cup \Delta}$, the matrix of the reflexive closure of the transitive closure.
