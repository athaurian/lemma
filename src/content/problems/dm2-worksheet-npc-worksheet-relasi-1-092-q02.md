---
id: "dm2-worksheet-npc-worksheet-relasi-1-092-q02"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Matematika Diskret II: Worksheet Relasi 1 (Sifat-sifat Relasi dan Penutup Relasi)"
paper_slug: "dm2-worksheet-npc-worksheet-relasi-1-092"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/Worksheet Relasi 1 - 092.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The worksheet prints no academic year, term, or point weights. Those fields are therefore Unknown or null."
  - "The source has no answer key. Universal claims on the infinite set of positive integers are proved by hand, and counterexamples are finite witnesses."
  - "The table header question marks (Refleksif? and the rest) are verbatim from the source and kept on purpose. The docstyle STRUCT-HEADING findings on that row are accepted for verbatim content."
---

## Problem

Tentukan apakah relasi $R$ pada himpunan bilangan bulat positif bersifat refleksif, irrefleksif, simetri, antisimetri, asimetri dan transitif, dimana $(x,y) \in R \times R$ jika dan hanya jika:

| Relasi R | Refleksif? | Irrefleksif? | Simetri? | Asimetri? | Antisimetri? | Transitif? |
| --- | --- | --- | --- | --- | --- | --- |
| $x \neq y$ | | | | | | |
| $xy \ge 1$ | | | | | | |
| $x = y + 1$ | | | | | | |
| $x \equiv y \pmod{7}$ | | | | | | |
| $x = y^{2}$ | | | | | | |
| $x \ge y^{2}$ | | | | | | |

## Hint

Let the set be the positive integers. For each row, try to prove each property, and when the proof fails look for the smallest counterexample. Pay attention to the diagonal pairs: $(1,1)$ belongs to $x = y^{2}$ and to $x \ge y^{2}$, which immediately rules out irreflexive and asymmetric for both rows.

## Solution

Let $\mathbb{Z}^{+} = \{1,2,3,\ldots\}$ be the set of positive integers. The completed table is:

| Relasi R | Refleksif? | Irrefleksif? | Simetri? | Asimetri? | Antisimetri? | Transitif? |
| --- | --- | --- | --- | --- | --- | --- |
| $x \neq y$ | No | Yes | Yes | No | No | No |
| $xy \ge 1$ | Yes | No | Yes | No | No | Yes |
| $x = y + 1$ | No | Yes | No | Yes | Yes | No |
| $x \equiv y \pmod{7}$ | Yes | No | Yes | No | No | Yes |
| $x = y^{2}$ | No | No | No | No | Yes | No |
| $x \ge y^{2}$ | No | No | No | No | Yes | Yes |

Row-by-row reasoning:

1. $x \neq y$:
   - Not reflexive, since $(1,1) \notin R$.
   - Irreflexive, since $x \neq x$ is false for every $x$.
   - Symmetric, since $x \neq y \iff y \neq x$.
   - Not asymmetric and not antisymmetric, since $(1,2) \in R$ and $(2,1) \in R$ with $1 \neq 2$.
   - Not transitive, since $(1,2),(2,1) \in R$ but $(1,1) \notin R$.

2. $xy \ge 1$ (here $R = \mathbb{Z}^{+} \times \mathbb{Z}^{+}$, since $xy \ge 1$ for all positive $x,y$):
   - Reflexive, since $x \cdot x \ge 1$.
   - Not irreflexive, since $(1,1) \in R$.
   - Symmetric, since $xy = yx$.
   - Not asymmetric and not antisymmetric, since $(1,2) \in R$ and $(2,1) \in R$ with $1 \neq 2$.
   - Transitive, since $xy \ge 1$ and $yz \ge 1$ imply $xz \ge 1$ for positive $x,y,z$ (in fact every pair is in $R$).

3. $x = y + 1$:
   - Not reflexive, since $x \neq x + 1$.
   - Irreflexive, since $x = x + 1$ is impossible.
   - Not symmetric, since $(2,1) \in R$ but $(1,2) \notin R$.
   - Asymmetric: if $x = y + 1$ then $y = x - 1 \neq x + 1$, so $(y,x) \notin R$. Asymmetric implies antisymmetric.
   - Not transitive, since $(3,2),(2,1) \in R$ but $(3,1) \notin R$.

4. $x \equiv y \pmod{7}$:
   - Reflexive, since $x \equiv x \pmod{7}$.
   - Not irreflexive, since $(1,1) \in R$.
   - Symmetric, since congruence is symmetric.
   - Not asymmetric and not antisymmetric, since $(1,8) \in R$ and $(8,1) \in R$ with $1 \neq 8$.
   - Transitive: if $7 \mid (x - y)$ and $7 \mid (y - z)$ then $7 \mid (x - z)$.

5. $x = y^{2}$:
   - Not reflexive, since $2 \neq 2^{2}$.
   - Not irreflexive, since $(1,1) \in R$ ($1 = 1^{2}$).
   - Not symmetric, since $(4,2) \in R$ but $(2,4) \notin R$.
   - Not asymmetric, since $(1,1) \in R$.
   - Antisymmetric: if $x = y^{2}$ and $y = x^{2}$, then $x = x^{4}$, so $x = 1$ (as $x$ is positive), which gives $y = 1 = x$.
   - Not transitive, since $(16,4),(4,2) \in R$ but $(16,2) \notin R$.

6. $x \ge y^{2}$:
   - Not reflexive, since $2 \ge 2^{2}$ is false.
   - Not irreflexive, since $(1,1) \in R$.
   - Not symmetric, since $(4,1) \in R$ but $(1,4) \notin R$.
   - Not asymmetric, since $(1,1) \in R$.
   - Antisymmetric: if $x \ge y^{2}$ and $y \ge x^{2}$, then $x \ge y^{2} \ge x^{4}$, so $x = 1$, and then $y^{2} \le 1$, so $y = 1 = x$.
   - Transitive: if $x \ge y^{2}$ and $y \ge z^{2}$, then $x \ge y^{2} \ge z^{4} \ge z^{2}$, because $z \ge 1$ gives $z^{4} \ge z^{2}$.
