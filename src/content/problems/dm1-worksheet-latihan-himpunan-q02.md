---
id: "dm1-worksheet-latihan-himpunan-q02"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Himpunan (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-latihan-himpunan"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-worksheet-latihan-himpunan-q02.py"
source_files:
  - "md_01/worksheets/latihan_himpunan.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No rubric or answer key exists for this worksheet. The power-set answers were checked with Python and SymPy."
  - "The worksheet prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Tentukan manakah diantara himpunan berikut yang merupakan himpunan kuasa (powerset) dari sebuah himpunan. Diketahui a dan b adalah elemen yang berbeda.

a. $\emptyset$

b. $\{\emptyset, \{a\}\}$

c. $\{\emptyset, \{a\}, \{\emptyset, a\}\}$

d. $\{\emptyset, \{a\}, \{b\}, \{a, b\}\}$

## Hint

A family $\mathcal{F}$ is a power set exactly when $\mathcal{F} = \wp(S)$ for $S = \bigcup \mathcal{F}$: collect every element that appears inside a member, then compare the family with all subsets of that collection. Equivalently, check downward closure: whenever $X$ belongs to the family, every subset of $X$ must belong too, and the family must have exactly $2^{|S|}$ members.

## Solution

Let $\mathcal{F}$ be the given family and set $S = \bigcup \mathcal{F}$. If $\mathcal{F} = \wp(S')$ for a set $S'$, then $S' = \bigcup \wp(S') = \bigcup \mathcal{F} = S$, and it is enough to compare $\mathcal{F}$ with $\wp(S)$.

**Part a.** No. Every power set contains $\emptyset$ as an element, because the empty set is a subset of every set. The family $\emptyset$ has no elements at all, so it cannot be a power set.

**Part b.** Yes: $\wp(\{a\}) = \boxed{\{\emptyset, \{a\}\}}$.

**Part c.** No. Here $S = \bigcup \mathcal{F} = \emptyset \cup \{a\} \cup \{\emptyset, a\} = \{a, \emptyset\}$, and

$$\wp(S) = \{\emptyset, \{a\}, \{\emptyset\}, \{a, \emptyset\}\}.$$

This power set has four elements, while the given family has only three and does not contain $\{\emptyset\}$. The two families differ, so $\mathcal{F} \neq \wp(S)$.

If the symbol $a$ were allowed to denote $\emptyset$ itself, then $\{a\} = \{\emptyset\} = \{\emptyset, a\}$ and the family would collapse to $\{\emptyset, \{\emptyset\}\} = \wp(\{\emptyset\})$. The exercise treats $a$ and $b$ as distinct non-empty elements, and under that reading the answer is no.

**Part d.** Yes: since $a \neq b$,

$$\wp(\{a, b\}) = \boxed{\{\emptyset, \{a\}, \{b\}, \{a, b\}\}}.$$
