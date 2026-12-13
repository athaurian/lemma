---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q027"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 27
question_label: "27"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 155)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

27. Prove that $\mathcal{P}(A) \subseteq \mathcal{P}(B)$ if and only if $A \subseteq B$.

## Hint

For the forward direction use that $A \in \mathcal{P}(A)$. For the reverse direction take an arbitrary $X \in \mathcal{P}(A)$ and remember what $X \in \mathcal{P}(A)$ means.

## Solution

($\Rightarrow$) Suppose $\mathcal{P}(A) \subseteq \mathcal{P}(B)$. Since $A \subseteq A$, we have $A \in \mathcal{P}(A)$, hence $A \in \mathcal{P}(B)$, which means $A \subseteq B$.

($\Leftarrow$) Suppose $A \subseteq B$. Let $X \in \mathcal{P}(A)$ be arbitrary. Then $X \subseteq A \subseteq B$, so $X \subseteq B$, that is, $X \in \mathcal{P}(B)$. Therefore $\mathcal{P}(A) \subseteq \mathcal{P}(B)$.
