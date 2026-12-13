---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q172"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 46
question_label: "46"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 186)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

46. Let $f$ be a function from $A$ to $B$. Let $S$ and $T$ be subsets of $B$. Show that

a) $f^{-1}(S \cup T) = f^{-1}(S) \cup f^{-1}(T)$.

b) $f^{-1}(S \cap T) = f^{-1}(S) \cap f^{-1}(T)$.

## Hint

$a \in f^{-1}(X) \iff f(a) \in X$. Reduce both sides to a statement about $f(a)$.

## Solution

For $a \in A$:
a) $a \in f^{-1}(S \cup T) \iff f(a) \in S \cup T \iff f(a) \in S \text{ or } f(a) \in T \iff a \in f^{-1}(S) \text{ or } a \in f^{-1}(T) \iff a \in f^{-1}(S) \cup f^{-1}(T)$.

b) $a \in f^{-1}(S \cap T) \iff f(a) \in S \cap T \iff f(a) \in S \text{ and } f(a) \in T \iff a \in f^{-1}(S) \cap f^{-1}(T)$.

Hence the sets are equal in both parts.
