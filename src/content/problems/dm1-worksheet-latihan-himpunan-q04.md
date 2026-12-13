---
id: "dm1-worksheet-latihan-himpunan-q04"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Himpunan (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-latihan-himpunan"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "sets"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/worksheets/latihan_himpunan.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No rubric or answer key exists for this worksheet. The proofs are self-derived and were cross-checked on small finite sets."
  - "The worksheet prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Periksa kesamaan himpunan berikut untuk sembarang himpunan $A$ dan $B$. Jika kesamaan himpunannya berlaku, buktikan menggunakan set identities, atau menggunakan definisi operator himpunan. Jika tidak berlaku, berikan contoh penyangkal.

a. $(A \cap B) \cup (A \cap B) = B$

b. $(B - A) \cup (C - A) = (B \cup C) - A$

c. $(A - C) \cap (C - B) = \{\}$

## Hint

Simplify each left-hand side with set identities, using idempotence, distributivity and $X - Y = X \cap Y^c$. If the simplified form does not force the right-hand side, build a small counterexample.

## Solution

**Part a.** The equality fails for arbitrary sets. By idempotence,

$$(A \cap B) \cup (A \cap B) = A \cap B,$$

so the claim is $A \cap B = B$, which is true exactly when $B \subseteq A$. Counterexample: take $A = \emptyset$ and $B = \{1\}$. The left side is $\emptyset \cap \{1\} = \emptyset$, which differs from $B = \{1\}$. Another counterexample is $A = \{1\}$ and $B = \{1, 2\}$, where the left side is $\{1\}$ and the right side is $\{1, 2\}$.

**Part b.** The equality is true. Using $X - Y = X \cap Y^c$ and distributivity of union over intersection,

$$(B - A) \cup (C - A) = (B \cap A^c) \cup (C \cap A^c) = (B \cup C) \cap A^c = (B \cup C) - A.$$

The same result follows element-wise: $x$ belongs to the left side exactly when $x \in B$ or $x \in C$, and $x \notin A$ in both cases, which is exactly $x \in (B \cup C) - A$.

**Part c.** The equality is true. Element-wise, if $x \in (A - C) \cap (C - B)$, then $x \in A - C$ implies $x \notin C$, while $x \in C - B$ gives $x \in C$, a contradiction. No element can satisfy both conditions, so the intersection is empty. With set identities,

$$(A - C) \cap (C - B) = (A \cap C^c) \cap (C \cap B^c) = A \cap (C \cap C^c) \cap B^c = A \cap \emptyset \cap B^c = \emptyset = \{\}.$$
