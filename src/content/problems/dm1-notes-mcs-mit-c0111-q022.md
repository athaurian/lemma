---
id: "dm1-notes-mcs-mit-c0111-q022"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 22
question_label: "4.22"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 134)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: definition
    label: Definition 4.5.2
    source: md_01/refs/mcs_mit.pdf
    page: 124
    excerpt: "Definition 4.5.2. Let A; B be (not necessarily finite) sets. Then 1. A surj B iff there is a surjective function from A to B. 2. A inj B iff there is an injective total relation from A to B. 3. A bij B iff there is a bijection from A to B. Lemma 4.5.3. For finite sets A; B: 1. If A surj B, then jAj \x15 jBj. 2. If A inj B, then jAj \x14 jBj. 3. If A bij B, then jAj D jBj. Proof. We’ve already given an “arrow” proof of implication 1. Implication 2. follows immediately from the fact that if R has the Œ\x14 1 out\x8D, function property, and the Œ\x15 1 in\x8D, surjective property, then R 1 is total and injective, so A surj B iff B inj A."

---

## Problem

(a) Prove that if $A \text{ surj } B$ and $B \text{ surj } C$, then $A \text{ surj } C$.

(b) Explain why $A \text{ surj } B$ iff $B \text{ inj } A$.

(c) Conclude from (a) and (b) that if $A \text{ inj } B$ and $B \text{ inj } C$, then $A \text{ inj } C$.

(d) According to Definition 4.5.2, $A \text{ inj } B$ requires a total injective relation. Explain why $A \text{ inj } B$ iff there is a total injective function from $A$ to $B$.

## Hint

For (a), compose the two surjective functions. For (b), invert a surjective function and note that its inverse relation is total and injective. For (d), extract one arrow per domain element from a total injective relation.

## Solution

(a) Let $f: A \to B$ and $g: B \to C$ be surjective. For $c \in C$ choose $b \in B$ with $g(b) = c$ and then $a \in A$ with $f(a) = b$. Then $g(f(a)) = c$, so $g \circ f: A \to C$ is surjective. Hence $A \text{ surj } C$.

(b) $(\Rightarrow)$ Let $f: A \to B$ be surjective. Its inverse relation $f^{-1} \subseteq B \times A$ is total, since every $b \in B$ has a preimage, and injective, since if $(b_1, a)$ and $(b_2, a)$ are in $f^{-1}$ then $f(a) = b_1 = b_2$. So $B \text{ inj } A$.

$(\Leftarrow)$ Let $R \subseteq B \times A$ be a total injective relation. Then $R^{-1} \subseteq A \times B$ is a function, since $R$ is injective gives at most one arrow out of each $a$ in $R^{-1}$, and it is surjective, since $R$ total gives at least one arrow into each $b$. So $A \text{ surj } B$.

(c) By (b) twice, $A \text{ inj } B \iff B \text{ surj } A$ and $B \text{ inj } C \iff C \text{ surj } B$. By (a), $C \text{ surj } B$ and $B \text{ surj } A$ give $C \text{ surj } A$, which by (b) is $A \text{ inj } C$.

(d) One direction is immediate, since a total injective function is a total injective relation.

Conversely, let $R \subseteq A \times B$ be a total injective relation. For each $a \in A$ choose one $b$ with $a R b$ (possible because $R$ is total) and put $(a, b)$ in $F$. Then $F$ is a total function: exactly one arrow out of each $a$. It is injective: if $(a_1, b), (a_2, b) \in F$, then both are in the injective relation $R$, so $a_1 = a_2$. So $F$ is a total injective function from $A$ to $B$. (The selection of one arrow for each $a$ is an application of the Choice axiom, which is part of the ZFC framework used in the text.)

## Rubric Notes

(No rubric exists for this unit.)
