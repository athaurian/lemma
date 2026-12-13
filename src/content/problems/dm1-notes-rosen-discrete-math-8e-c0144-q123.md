---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q123"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 72
question_label: "72"
points: null
language: "en"
topics:
  - "sets"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 169)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

72. Prove that each of the properties in parts (a)–(d) holds whenever $A$ and $B$ are finite sets.

a) $J(A, A) = 1$ and $d_J(A, A) = 0$

b) $J(A, B) = J(B, A)$ and $d_J(A, B) = d_J(B, A)$

c) $J(A, B) = 1$ and $d_J(A, B) = 0$ if and only if $A = B$

d) $0 \le J(A, B) \le 1$ and $0 \le d_J(A, B) \le 1$

e) Show that if $A$, $B$, and $C$ are sets, then $d_J(A, C) \le d_J(A, B) + d_J(B, C)$. (This inequality is known as the triangle inequality and together with parts (a), (b), and (c) implies that $d_J$ is a metric.)

## Hint

Recall $J(A, B) = |A \cap B| / |A \cup B|$ (and $J(\emptyset,\emptyset) = 1$), $d_J = 1 - J$. For (a)-(d) use $A \cap B \subseteq A \cup B$ and symmetry of $\cap, \cup$. For (e) split $A \cup B \cup C$ into its seven Venn regions and clear denominators.

## Solution

Throughout, $J(A, B) = |A \cap B| / |A \cup B|$ when $A \cup B \ne \emptyset$, and $J(\emptyset, \emptyset) = 1$ by convention; $d_J = 1 - J$.

a) If $A \ne \emptyset$: $J(A, A) = |A|/|A| = 1$, so $d_J(A, A) = 0$. For $A = \emptyset$ the convention gives $J = 1$, $d_J = 0$.

b) $A \cap B = B \cap A$ and $A \cup B = B \cup A$, so the ratios coincide, and so do the distances.

c) If $A = B$, part (a) gives $J = 1$ and $d_J = 0$. Conversely, $J(A, B) = 1$ means $|A \cap B| = |A \cup B|$ (the case $A = B = \emptyset$ being covered by the convention). Since $A \cap B \subseteq A \cup B$, equal sizes force $A \cap B = A \cup B$, which forces $A \subseteq B$ and $B \subseteq A$, i.e. $A = B$. Finally, $d_J(A, B) = 0 \iff J(A, B) = 1$.

d) $A \cap B \subseteq A \cup B$ gives $0 \le |A \cap B| \le |A \cup B|$, hence $0 \le J(A, B) \le 1$ when $A \cup B \ne \emptyset$ (and $J = 1$ otherwise). Since $d_J = 1 - J$, also $0 \le d_J(A, B) \le 1$.

e) We show $J(A, C) \ge J(A, B) + J(B, C) - 1$. Let the seven Venn-region cardinalities of $A, B, C$ be: $a = |A$ only$|$, $b = |B$ only$|$, $c = |C$ only$|$, $u = |A \cap B$ only$|$, $v = |A \cap C$ only$|$, $w = |B \cap C$ only$|$, $z = |A \cap B \cap C|$, all nonnegative. Then
$J(A, B) = \dfrac{u + z}{a + b + u + v + w + z}$, $J(B, C) = \dfrac{w + z}{b + c + u + v + w + z}$, $J(A, C) = \dfrac{v + z}{a + c + u + v + w + z}$.
Multiplying the desired inequality by the positive product $|A \cup B|\,|B \cup C|\,|A \cup C|$ and expanding, the left side minus the right side becomes a polynomial in $a, b, c, u, v, w, z$ all of whose coefficients are nonnegative (for example its terms include $2v^3$, $4abv$, $5buv$, $a^2b$, $b^2z$). A sum of nonnegative terms with nonnegative coefficients is $\ge 0$, so the inequality holds. Hence $d_J(A, C) = 1 - J(A, C) \le 1 - J(A, B) + 1 - J(B, C) = d_J(A, B) + d_J(B, C)$.
