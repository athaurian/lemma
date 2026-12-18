---
id: "dm1-notes-mcs-mit-c0264-q020"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 20
question_label: "7.20"
points: null
language: "en"
topics:
  - "sets"
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 279 / book p. 271)"
rubric_files: []
references:
  - kind: problem
    id: dm1-notes-mcs-mit-c0264-q018
  - kind: definition
    label: Definition 7.2.1
    source: md_01/refs/mcs_mit.pdf
    page: 230
    excerpt: "Definition 7.2.1. Recursively define the set RecMatch of strings as follows: \x0F Base case: \x15 2 RecMatch. \x0F Constructor case: If s; t 2 RecMatch, then"
  - kind: definition
    label: Definition 7.2.4
    source: md_01/refs/mcs_mit.pdf
    page: 232
    excerpt: "Definition 7.2.4. Define the set, AmbRecMatch \x12 f] ; [ g\x03 recursively as follows: \x0F Base case: \x15 2 AmbRecMatch, \x0F Constructor cases: if s; t 2 AmbRecMatch, then the strings [ s ] and st are also in AmbRecMatch. It’s pretty easy to see that the definition of AmbRecMatch is just another way to define RecMatch, that is AmbRecMatch D RecMatch (see Problem 7.20). The definition of AmbRecMatch is arguably easier to understand, but we didn’t use it because it’s ambiguous, while the trickier definition of RecMatch is unambiguous. Here’s an example that illustrates why this matters."
has_diagram: false
has_illegible: false
---

## Problem

We prove that two recursive definitions of strings of matched brackets, RecMatch of Definition 7.2.1 and AmbRecMatch of Definition 7.2.4 define the same set.

(a) Prove that the set RecMatch is closed under string concatenation. Namely, $\forall s, t \in \text{RecMatch}: s \cdot t \in \text{RecMatch}$.

(b) Prove by structural induction that $\text{AmbRecMatch} \subseteq \text{RecMatch}$.

(c) Prove that $\text{RecMatch} = \text{AmbRecMatch}$.

## Hint

(a) is Problem 7.18. For (b), both constructors of AmbRecMatch ($[s]$ and $st$) map into RecMatch using closure under concatenation. For (c), combine (b) with Problem 7.17.

## Solution

Recall the definitions. RecMatch (7.2.1): $\lambda \in \text{RecMatch}$, and $[s]t \in \text{RecMatch}$ for $s, t \in \text{RecMatch}$. AmbRecMatch (7.2.4): $\lambda \in \text{AmbRecMatch}$, and $[s]$, $st \in \text{AmbRecMatch}$ for $s, t \in \text{AmbRecMatch}$.

(a) Structural induction on $s$ (this is Problem 7.18): base $\lambda \cdot t = t$; constructor $([u]v) \cdot t = [u](v \cdot t)$, and $v \cdot t \in \text{RecMatch}$ by the induction hypothesis, so the result is in RecMatch by its constructor.

(b) Structural induction on $s \in \text{AmbRecMatch}$.

Base case: $\lambda \in \text{RecMatch}$.

Constructor case: let $s, t \in \text{AmbRecMatch}$. By the induction hypothesis $s, t \in \text{RecMatch}$. Then $[s] = [s]\lambda \in \text{RecMatch}$ by the constructor of RecMatch, and $st \in \text{RecMatch}$ by part (a).

(c) Part (b) gives $\text{AmbRecMatch} \subseteq \text{RecMatch}$, and Problem 7.17 gives $\text{RecMatch} \subseteq \text{AmbRecMatch}$. Hence $\text{RecMatch} = \text{AmbRecMatch}$.
