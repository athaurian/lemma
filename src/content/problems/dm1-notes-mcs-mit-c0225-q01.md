---
id: "dm1-notes-mcs-mit-c0225-q01"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Section 7.2 Strings of Matched Brackets"
paper_slug: "dm1-notes-mcs-mit-c0225"
question_number: 1
question_label: "Lemma 7.2.3"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 231 / book p. 223)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Pages 225-240 hold the body of MCS chapter 7 sections 7.1-7.4: definitions, worked lemmas and proofs, but no numbered exercise set. The chapter's problem set is outside this page range, so the only statement in range that poses a task is Lemma 7.2.3, whose proof the book defers to practice (Problem 7.9)."
  - "The book prints the empty string as lambda. The PDF text layer drops that glyph, so it was recovered from the embedded MathTime font (code 0x15 maps to lambda)."
  - "No official rubric or answer key exists for this unit, so the solution is a self-derived structural induction proof."
references:
  - kind: definition
    label: Definition 7.2.2
    source: md_01/refs/mcs_mit.pdf
    page: 231
    excerpt: "Definition 7.2.2. Base case: #c .\x15/ WWD 0. Constructor case: ( #c .s/ #c .ha; si/ WWD 1 C #c .s/"
  - kind: problem
    label: Problem 7.9
    id: dm1-notes-mcs-mit-c0264-q009

---

## Problem

The following Lemma follows directly by structural induction on Definition 7.2.2. We'll leave the proof for practice (Problem 7.9).

**Lemma 7.2.3.**

$$\#_c(s \cdot t) = \#_c(s) + \#_c(t)$$

## Hint

Use structural induction on $s$, proving the identity for every $t$ at once with the induction hypothesis $P(s) := \forall t \in A^*,\ \#_c(s \cdot t) = \#_c(s) + \#_c(t)$. The base case is $s = \lambda$, and in the constructor case $s = \langle a, r\rangle$ split on whether $a = c$, using Definition 7.2.2.

## Solution

Let $A$ be an alphabet, $c \in A$, and $\#_c(s)$ the number of occurrences of $c$ in $s$, as in Definition 7.2.2:

$$\#_c(\lambda) := 0, \qquad \#_c(\langle a, s\rangle) := \begin{cases} \#_c(s) & \text{if } a \ne c, \\ 1 + \#_c(s) & \text{if } a = c. \end{cases}$$

We prove by structural induction on $s \in A^*$ (Definition 7.1.1) the predicate

$$P(s) := \forall t \in A^*: \#_c(s \cdot t) = \#_c(s) + \#_c(t).$$

**Base case** ($s = \lambda$). For any $t \in A^*$, the base case of Definition 7.1.3 yields $\lambda \cdot t = t$. Then

$$\#_c(\lambda \cdot t) = \#_c(t) = 0 + \#_c(t) = \#_c(\lambda) + \#_c(t).$$

**Constructor case** ($s = \langle a, r\rangle$). Assume $P(r)$ is true. For any $t \in A^*$, the constructor case of Definition 7.1.3 yields $\langle a, r\rangle \cdot t = \langle a, r \cdot t\rangle$. By Definition 7.2.2,

$$\#_c(\langle a, r\rangle \cdot t) = \#_c(\langle a, r \cdot t\rangle) = \begin{cases} \#_c(r \cdot t) & \text{if } a \ne c, \\ 1 + \#_c(r \cdot t) & \text{if } a = c. \end{cases}$$

By the induction hypothesis $P(r)$ we have $\#_c(r \cdot t) = \#_c(r) + \#_c(t)$ in either case, so

$$\#_c(\langle a, r\rangle \cdot t) = \begin{cases} \#_c(r) + \#_c(t) & \text{if } a \ne c, \\ 1 + \#_c(r) + \#_c(t) & \text{if } a = c \end{cases} = \#_c(\langle a, r\rangle) + \#_c(t),$$

where the last step is again Definition 7.2.2. This proves $P(\langle a, r\rangle)$.

By structural induction $P(s)$ holds for all $s \in A^*$, which is Lemma 7.2.3.
