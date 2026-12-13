---
id: "dm1-worksheet-pembuktian-himpunan-q03"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Worksheet Discrete Mathematics 1 - Pembuktian Himpunan"
paper_slug: "dm1-worksheet-pembuktian-himpunan"
question_number: 3
question_label: "Contoh 3"
points: null
language: "mixed"
topics:
  - "sets"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/worksheets/pembuktian_himpunan.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints a worked solution; the Solution section transcribes it."
  - "Page 4 is an image-only screenshot, so the text was read from the OCR layer and the math symbols were rebuilt from context."
---

## Problem

Contoh 3

Prove the first distributive law from Table 1, which states that $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ for all sets $A$, $B$, and $C$.

## Hint

Prove a set identity with two subset inclusions. For each direction, take an arbitrary element of one side and chase its membership through the definitions of intersection and union.

## Solution

We will prove this identity by showing that each side is a subset of the other side.

**First inclusion.** Suppose that $x \in A \cap (B \cup C)$. Then $x \in A$ and $x \in B \cup C$. By the definition of union, it follows that $x \in A$, and $x \in B$ or $x \in C$ (or both). Consequently, \(x \in A\) and \(x \in B\), or \(x \in A\) and \(x \in C\). By the definition of intersection, it follows that $x \in A \cap B$ or $x \in A \cap C$. Using the definition of union, we conclude that $x \in (A \cap B) \cup (A \cap C)$. We conclude that

$$A \cap (B \cup C) \subseteq (A \cap B) \cup (A \cap C).$$

**Second inclusion.** Now suppose that $x \in (A \cap B) \cup (A \cap C)$. Then, by the definition of union, $x \in A \cap B$ or $x \in A \cap C$. By the definition of intersection, it follows that \(x \in A\) and \(x \in B\), or that \(x \in A\) and \(x \in C\). From this we see that $x \in A$, and $x \in B$ or $x \in C$. Consequently, by the definition of union we see that $x \in A$ and $x \in B \cup C$. Furthermore, by the definition of intersection, it follows that $x \in A \cap (B \cup C)$. We conclude that

$$(A \cap B) \cup (A \cap C) \subseteq A \cap (B \cup C).$$

This completes the proof of the identity. $\blacksquare$
