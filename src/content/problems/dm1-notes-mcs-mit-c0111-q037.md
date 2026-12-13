---
id: "dm1-notes-mcs-mit-c0111-q037"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 37
question_label: "4.37"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 142-143)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The set $\{1, 2, 3\}^\omega$ consists of the infinite sequences of the digits 1, 2, and 3, and likewise $\{4, 5\}^\omega$ is the set of infinite sequences of the digits 4, 5. For example
$$123123123\ldots \in \{1, 2, 3\}^\omega,$$
$$222222222222\ldots \in \{1, 2, 3\}^\omega,$$
$$4554445554444\ldots \in \{4, 5\}^\omega.$$

(a) Give an example of a total injective function
$$f: \{1, 2, 3\}^\omega \to \{4, 5\}^\omega.$$

(b) Give an example of a bijection $g: \bigl(\{1, 2, 3\}^\omega \times \{1, 2, 3\}^\omega\bigr) \to \{1, 2, 3\}^\omega$.

(c) Explain why there is a bijection between $\{1, 2, 3\}^\omega \times \{1, 2, 3\}^\omega$ and $\{4, 5\}^\omega$. (You need not explicitly define the bijection.)

## Hint

For (a), code each digit as a two-digit block over $\{4, 5\}$ so that the blocks can be decoded uniquely. For (b), interleave the two sequences. For (c), use (a) and (b) together with the Cantor-Schröder-Bernstein theorem or a cardinality argument.

## Solution

(a) Code each digit by a two-digit block:
$$1 \mapsto 44, \qquad 2 \mapsto 45, \qquad 3 \mapsto 54,$$
and apply the code to every digit of a sequence, for example $123\ldots \mapsto 444554\ldots$. The result uses only the digits 4 and 5, so $f$ is total into $\{4, 5\}^\omega$. It is injective: split the image into consecutive pairs and decode each pair ($44 \mapsto 1$, $45 \mapsto 2$, $54 \mapsto 3$), which recovers the original sequence uniquely.

(b) Define
$$g(s, t) = (s_0, t_0, s_1, t_1, s_2, t_2, \ldots),$$
the interleaving of the two sequences. It is a bijection: its inverse takes a sequence $u$ to the pair of its even-indexed and odd-indexed subsequences.

(c) Both sets have the cardinality of the continuum, and one can argue with the Cantor-Schröder-Bernstein theorem. By (a) there is an injection $\{1, 2, 3\}^\omega \to \{4, 5\}^\omega$, and composing with the bijection (b) gives an injection
$$\{1, 2, 3\}^\omega \times \{1, 2, 3\}^\omega \to \{4, 5\}^\omega.$$
In the other direction, renaming digits ($4 \mapsto 1$, $5 \mapsto 2$) gives an injection $\{4, 5\}^\omega \to \{1, 2, 3\}^\omega$, and pairing with a fixed sequence such as $111\ldots$ gives an injection into the product. Cantor-Schröder-Bernstein then yields a bijection.

## Rubric Notes

(No rubric exists for this unit.)
