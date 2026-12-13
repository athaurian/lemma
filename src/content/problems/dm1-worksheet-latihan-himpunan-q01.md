---
id: "dm1-worksheet-latihan-himpunan-q01"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Himpunan (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-latihan-himpunan"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-worksheet-latihan-himpunan-q01.py"
source_files:
  - "md_01/worksheets/latihan_himpunan.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No rubric or answer key exists for this worksheet. Every final answer was checked with Python set computations."
  - "The worksheet prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Diberikan sebuah himpunan $P = \{1, 2, 3, 4, 5\}$ dan $Q = \{2, 4, 6, 8, 10\}$ dengan semesta $\mathbb{Z}$ (himpunan bilangan bulat).

a. Apakah $P = Q$? Jelaskan.

b. Nyatakan $P$ dan $Q$ menggunakan notasi set bulder.

c. Ada berapa banyak himpunan bagian yang mungkin dibentuk dari $P$?

d. Tuliskan semua himpunan bagian yang dapat dibentuk dari $P$ yang juga merupakan himpunan bagian dari $Q$.

e. Tentukan hasil dari operasi himpunan berikut.

&nbsp;&nbsp;&nbsp;&nbsp;i. $P - Q$

&nbsp;&nbsp;&nbsp;&nbsp;ii. $Q - P$

&nbsp;&nbsp;&nbsp;&nbsp;iii. $P \oplus Q$

f. Manakah yang benar, $\{\} \in \wp(Q)$ atau $\{\} \subseteq \wp(Q)$?

g. Tentukan hasil dari:

&nbsp;&nbsp;&nbsp;&nbsp;i. $|P \times Q|$

&nbsp;&nbsp;&nbsp;&nbsp;ii. $|\wp(P \times Q)|$

&nbsp;&nbsp;&nbsp;&nbsp;iii. $\wp(P) - \wp(Q)$

## Hint

Work through the parts with the basic definitions: compare elements for equality, count subsets with $2^{|P|}$, intersect $P$ and $Q$ for part d, and apply the difference and symmetric-difference operators in part e. In part f, test both claims with the empty set, which is an element of every power set and a subset of every set.

## Solution

**Part a.** No. $\boxed{P \neq Q}$: for example $1 \in P$ but $1 \notin Q$ (also $6 \in Q$ but $6 \notin P$). Two sets are equal only when every element of one belongs to the other.

**Part b.** With universe $\mathbb{Z}$,

$$P = \boxed{\{x \in \mathbb{Z} \mid 1 \le x \le 5\}}, \qquad Q = \boxed{\{x \in \mathbb{Z} \mid x = 2k \text{ with } k \in \mathbb{Z},\ 1 \le k \le 5\}}.$$

Equivalently $Q = \{2k \mid k \in \mathbb{Z},\ 1 \le k \le 5\}$.

**Part c.** $|P| = 5$, so $P$ has $2^{5} = \boxed{32}$ subsets (including $\emptyset$ and $P$ itself).

**Part d.** A subset $S$ of $P$ is also a subset of $Q$ exactly when $S \subseteq P \cap Q = \{2, 4\}$. The subsets are

$$\boxed{\emptyset, \quad \{2\}, \quad \{4\}, \quad \{2, 4\}}.$$

**Part e.**

i. $P - Q = \boxed{\{1, 3, 5\}}$.

ii. $Q - P = \boxed{\{6, 8, 10\}}$.

iii. $P \oplus Q = (P - Q) \cup (Q - P) = \boxed{\{1, 3, 5, 6, 8, 10\}}$.

**Part f.** Both statements are true. Write $\{\} = \emptyset$. Since $\emptyset \subseteq Q$, the empty set is one of the subsets of $Q$, so $\emptyset \in \wp(Q)$. And since the empty set is a subset of every set, $\emptyset \subseteq \wp(Q)$ as well. The two alternatives are not exclusive: both are true.

**Part g.**

i. $|P \times Q| = |P| \cdot |Q| = 5 \cdot 5 = \boxed{25}$.

ii. $|\wp(P \times Q)| = 2^{|P \times Q|} = 2^{25} = \boxed{33\,554\,432}$.

iii. A set belongs to $\wp(P) - \wp(Q)$ exactly when it is a subset of $P$ but not of $Q$:

$$\wp(P) - \wp(Q) = \{S \subseteq P \mid S \nsubseteq Q\} = \boxed{\{S \subseteq P \mid S \cap \{1, 3, 5\} \neq \emptyset\}}.$$

Since $\wp(P) \cap \wp(Q) = \wp(P \cap Q) = \wp(\{2,4\})$ has $4$ elements, this difference has $32 - 4 = 28$ elements. For example $\{1\}$, $\{2,3\}$, $\{1,2,4\}$ and $P$ itself belong to it, while $\{2,4\}$ does not.
