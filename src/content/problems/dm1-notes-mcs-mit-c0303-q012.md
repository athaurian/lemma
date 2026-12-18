---
id: "dm1-notes-mcs-mit-c0303-q012"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 12
question_label: "8.12"
points: null
language: "en"
topics:
  - "sets"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 328 / book p. 320)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: lemma
    label: Lemma 8.1.7
    source: md_01/refs/mcs_mit.pdf
    page: 306
    excerpt: Lemma 8.1.7. Let A be a set and b … A. Then A is infinite iff A bij A [ fbg.

---

## Problem

(a) Several students felt the proof of Lemma 8.1.7 was worrisome, if not circular. What do you think?

(b) Use the proof of Lemma 8.1.7 to show that if $A$ is an infinite set, then $A \mathrel{\text{surj}} \mathbb{N}$, that is, every infinite set is "at least as big as" the set of nonnegative integers.

## Hint

The construction only needs that $A$ has more than $n$ elements at stage $n$, which follows from $A$ being infinite. For part (b), turn the sequence of distinct elements into a surjection.

## Solution

(a) The proof is not circular. It defines elements recursively: $a_0$ is any element of $A$, and $a_{n+1}$ is any element of $A \setminus \{a_0, \ldots, a_n\}$. The set $A \setminus \{a_0, \ldots, a_n\}$ is nonempty because $A$ is infinite, meaning not finite, so $A$ has more than $n+1$ elements. The definition is a legitimate recursion on $n$, justified by induction: at every finite stage the required set is nonempty. The conclusion is an infinite sequence $a_0, a_1, \ldots$ of distinct elements, which is exactly an injection $\mathbb{N} \to A$.

One real caveat is that the construction makes countably many arbitrary choices. That is justified by the Axiom of Choice (countable choice), which the book's informal argument takes for granted. The students' worry that the proof assumes what it proves is misplaced, since the sequence comes from the hypothesis "$A$ is infinite", not from the lemma's conclusion.

(b) Take the sequence $a_0, a_1, a_2, \ldots$ of distinct elements of $A$ produced in the proof of Lemma 8.1.7. Define $f: A \to \mathbb{N}$ with the following rule.
$$f(a_n) := n \quad \text{for } n \in \mathbb{N}, \qquad f(a) := 0 \quad \text{for } a \notin \{a_0, a_1, \ldots\}.$$
Every $n \in \mathbb{N}$ equals $f(a_n)$, so $f$ is surjective and $A \mathrel{\text{surj}} \mathbb{N}$.
