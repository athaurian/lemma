---
id: "dm1-notes-mcs-mit-c0264-q030"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 30
question_label: "7.30"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 289 / book p. 281)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The printed example keeps the symbols of the second summand: as extracted, erase([[3 * [x * x]] + [[2 * x] + 1]]) = [[[]]][[2 * x] + 1]]. Under the stated definition every symbol except brackets should be erased. The statement is transcribed verbatim as printed."
---

## Problem

(a) Give a recursive definition of a function $\mathrm{erase}(e)$ that erases all the symbols in $e \in \text{Aexp}$ but the brackets. For example
$$\mathrm{erase}([[3 * [x * x]] + [[2 * x] + 1]]) = [[[]]][[2 * x] + 1]].$$

(b) Prove that $\mathrm{erase}(e) \in \text{RecMatch}$ for all $e \in \text{Aexp}$.

(c) Give an example of a small string $s \in \text{RecMatch}$ such that $[s] \ne \mathrm{erase}(e)$ for any $e \in \text{Aexp}$.

## Hint

(a) Erase a variable or numeral to the empty string, and a sum, product or negative to the brackets of its components with the operation symbol removed. (b) Induct on the definition of Aexp: each constructor produces a RecMatch string $[u]v$. (c) Every nonempty erase result has the form $[uv]$ with $u, v$ themselves erase results, so look for a RecMatch string $s$ such that $[s]$ has no such split.

## Solution

(a) Recursive definition on $e \in \text{Aexp}$:
$$\mathrm{erase}(x) := \lambda, \qquad \mathrm{erase}(k) := \lambda,$$
$$\mathrm{erase}([e_1 + e_2]) := [\mathrm{erase}(e_1)\,\mathrm{erase}(e_2)], \qquad \mathrm{erase}([e_1 * e_2]) := [\mathrm{erase}(e_1)\,\mathrm{erase}(e_2)],$$
$$\mathrm{erase}(-[e_1]) := [\mathrm{erase}(e_1)].$$

(b) Structural induction on $e \in \text{Aexp}$, with the induction hypothesis $\mathrm{erase}(e) \in \text{RecMatch}$.
Base cases: $\mathrm{erase}(x) = \lambda \in \text{RecMatch}$ and $\mathrm{erase}(k) = \lambda \in \text{RecMatch}$.
Constructor cases: recall that $[u]v \in \text{RecMatch}$ whenever $u, v \in \text{RecMatch}$ (Definition 7.2.1). For $e = [e_1 + e_2]$,
$$\mathrm{erase}(e) = [\mathrm{erase}(e_1)\,\mathrm{erase}(e_2)] = [u]v$$
with $u = \mathrm{erase}(e_1)$ and $v = \mathrm{erase}(e_2)$ both in RecMatch by the induction hypothesis, hence $\mathrm{erase}(e) \in \text{RecMatch}$. The product case is identical, and the negative case is $[\mathrm{erase}(e_1)] = [\mathrm{erase}(e_1)]\,\lambda$.

(c) Let $E$ be the image of erase. By (a), $E$ is the smallest set with $\lambda \in E$ and $[uv] \in E$ whenever $u, v \in E$. Every nonempty element of $E$ is therefore of the form $[uv]$ with $u, v \in E$.
Take $s = \boxed{[][][]} \in \text{RecMatch}$. Then $[s] = [[][][]]$. If $[s] = [uv] \in E$ with $u, v \in E$, then $uv = [][][]$. The possible splits are $\lambda \cdot [][][]$, $[] \cdot [][]$, $[][] \cdot []$ and $[][][] \cdot \lambda$. None of $[][][]$ and $[][]$ lies in $E$ (each starts with $[$ and ends with $]$ but a proper prefix is already balanced, so it is not of the form $[w]$), and $\lambda \in E$ but the other factor is not. Hence no split has both factors in $E$, so $[s] \notin E$.
