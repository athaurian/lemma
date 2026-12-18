---
id: "dm1-notes-mcs-mit-c0264-q024"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 24
question_label: "7.24"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "propositional-logic"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 284-286 / book pp. 276-278)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "Figure 7.12 (a gate connection (x, y, G, I) feeding the wires I) is illustrative. The original embedded image was extracted from PDF page 284 (xref 10250, 3264x2448 JPEG) rather than recreated."
references:
  - kind: figure
    label: Figure 7.12
    source: md_01/refs/mcs_mit.pdf
    page: 284
    excerpt: "Figure 7.12 Digital Circuit Constructor Step (i) Conclude by structural induction that all C-D languages are boring. So we have proved that the set .00/\x03 of even length all-0 words is not a C-D language."

---

## Problem

We can explain in a simple and precise way how digital circuits work, and gain the powerful proof method of structural induction to verify their properties, by defining digital circuits as a recursive data type DigCirc. The definition is a little easier to state if all the gates in the circuit take two inputs, so we will use the two-input NOR gate rather than a one-input NOT, and let the set of gates be
$$\text{Gates} := \{\text{NOR}, \text{AND}, \text{OR}, \text{XOR}\}.$$
A digital circuit will be a recursively defined list of gate connections of the form $(x, y, G, I)$ where $G$ is a gate, $x$ and $y$ are the input wires, and $I$ is the set of wires that the gate output feeds into as illustrated in Figure 7.12.

![A gate connection with input wires x and y and output feeding the wires I](/diagrams/dm1-notes-mcs-mit-c0264-q024-fig1.jpg)

Formally, we let $W$ be a set $w_0, w_1, \dots$ whose elements are called wires, and $O \notin W$ be an object called the output.

Definition. The set of digital circuit DigCirc, and their inputs and internal wires, are defined recursively as follows:

Base case: If $x, y \in W$, then $C \in \text{DigCirc}$, where
$$C = \mathrm{list}((x, y, G, \{O\})) \text{ for some } G \in \text{Gates};$$
$$\mathrm{inputs}(C) := \{x, y\};$$
$$\mathrm{internal}(C) := \varnothing.$$

Constructor cases: If
$$C \in \text{DigCirc};$$
$$I \subseteq \mathrm{inputs}(C), I \ne \varnothing;$$
$$x, y \in W \setminus (I \cup \mathrm{internal}(C))$$
then $D \in \text{DigCirc}$, where
$$D = \mathrm{cons}((x, y, G, I), C) \text{ for some } G \in \text{Gates};$$
$$\mathrm{inputs}(D) := \{x, y\} \cup (\mathrm{inputs}(C) \setminus I);$$
$$\mathrm{internal}(D) := \mathrm{internal}(C) \cup I.$$

For any circuit $C$ define
$$\mathrm{wires}(C) := \mathrm{inputs}(C) \cup \mathrm{internal}(C) \cup \{O\}.$$

A wire assignment for $C$ is a function
$$\alpha: \mathrm{wires}(C) \to \{T, F\}$$
such that for each gate connection $(x, y, G, I) \in C$,
$$\alpha(i) = (\alpha(x)\ G\ \alpha(y)) \text{ for all } i \in I.$$

(a) Define an environment for $C$ to be a function $e: \mathrm{inputs}(C) \to \{T, F\}$. Prove that if two wire assignments for $C$ are equal for each wire in $\mathrm{inputs}(C)$, then the wire assignments are equal for all wires.

Part (a) implies that for any environment $e$ for $C$, there is a unique wire assignment $\alpha_e$ such that
$$\alpha_e(w) = e(w) \text{ for all } w \in \mathrm{inputs}(C).$$

So for any input environment $e$, the circuit computes a unique output
$$\mathrm{eval}(C, e) := \alpha_e(O).$$

Now suppose $F$ is a propositional formula whose propositional variables are the input wires of some circuit $C$. Then $C$ and $F$ are defined to be equivalent iff
$$\mathrm{eval}(C, e) = \mathrm{eval}(F, e)$$
for all environments $e$ for $C$.

(b) Define a function $E(C)$ recursively on the definition of circuit $C$, such that $E(C)$ is a propositional formula equivalent to $C$. Then verify the recursive definition by proving the equivalence using structural induction.

(c) Give examples where $E(C)$ is exponentially larger than $C$.

## Hint

(a) Induct on the circuit. For the constructor case, two assignments that agree on the new inputs either agree on the fed wires $I$ by the gate condition, or agree because those wires are still inputs of the old circuit. (b) A gate connection replaces each wire in $I$ by $(x\ G\ y)$ inside the formula of the remaining circuit. (c) Feed each gate's output into many wires at once.

## Solution

(a) Structural induction on $C$.

Base case: $C = \mathrm{list}((x, y, G, \{O\}))$. Then $\mathrm{wires}(C) = \{x, y, O\}$ and $\mathrm{internal}(C) = \varnothing$. Two wire assignments $\alpha, \beta$ that agree on inputs $\{x,y\}$ satisfy
$$\alpha(O) = \alpha(x)\ G\ \alpha(y) = \beta(x)\ G\ \beta(y) = \beta(O).$$

Constructor case: $D = \mathrm{cons}((x, y, G, I), C)$. Suppose $\alpha, \beta$ agree on $\mathrm{inputs}(D) = \{x,y\} \cup (\mathrm{inputs}(C) \setminus I)$. For $i \in I$ the gate condition gives
$$\alpha(i) = \alpha(x)\ G\ \alpha(y) = \beta(x)\ G\ \beta(y) = \beta(i).$$
Hence $\alpha, \beta$ agree on $\mathrm{inputs}(C) \subseteq (\mathrm{inputs}(C) \setminus I) \cup I$. By the induction hypothesis they agree on all of $\mathrm{wires}(C)$. Since $\mathrm{wires}(D) = \mathrm{wires}(C) \cup \{x, y\}$ (the internal wires of $D$ are $\mathrm{internal}(C) \cup I$, and $I \subseteq \mathrm{inputs}(C)$), and they agree on $\{x,y\}$ by assumption, they agree on all wires of $D$.

(b) Definition of $E$ by recursion on $C$:
- Base case: $E(\mathrm{list}((x, y, G, \{O\}))) := (x\ G\ y)$.
- Constructor case: for $D = \mathrm{cons}((x, y, G, I), C)$, let $E(D)$ be the formula $E(C)$ with every occurrence of each wire $i \in I$ replaced by $(x\ G\ y)$.

Equivalence proof by structural induction. For a circuit $C$ and environment $e$, prove $\mathrm{eval}(C, e) = \mathrm{eval}(E(C), e)$.

Base case: a wire assignment for $\mathrm{list}((x,y,G,\{O\}))$ satisfies $\alpha(O) = \alpha(x)\ G\ \alpha(y)$, so $\mathrm{eval}(C, e) = e(x)\ G\ e(y) = \mathrm{eval}((x\ G\ y), e)$.

Constructor case: $D = \mathrm{cons}((x,y,G,I), C)$ and let $e$ be an environment for $D$. Let $\alpha_e$ be the unique wire assignment for $D$. Its restriction to $\mathrm{wires}(C)$ is a wire assignment for $C$ (all gate conditions of $C$ are among those of $D$). Define an environment $e'$ for $C$ by $e'(w) := e(w)$ for $w \in \mathrm{inputs}(C) \setminus I$ and $e'(i) := e(x)\ G\ e(y)$ for $i \in I$. The restriction of $\alpha_e$ agrees with $e'$ on $\mathrm{inputs}(C)$, so by uniqueness it is $\alpha_{e'}$. Then
$$\mathrm{eval}(D, e) = \alpha_e(O) = \alpha_{e'}(O) = \mathrm{eval}(C, e').$$
By the induction hypothesis, $\mathrm{eval}(C, e') = \mathrm{eval}(E(C), e')$, and by the definition of substitution, $\mathrm{eval}(E(C), e') = \mathrm{eval}(E(D), e)$.

(c) Build a chain of gates where each new gate feeds all current inputs at once. Start with $C_1 = \mathrm{list}((x_1, x_2, \text{AND}, \{O\}))$, so $E(C_1) = (x_1 \text{ AND } x_2)$ has size 3. Given $C_k$ with input wires $\{u_1, \dots, u_m\}$, take fresh wires $p, q$ and $C_{k+1} = \mathrm{cons}((p, q, \text{AND}, \{u_1, \dots, u_m\}), C_k)$. Then $E(C_{k+1})$ is $E(C_k)$ with every $u_j$ replaced by $(p \text{ AND } q)$, which roughly doubles the formula at each step while the circuit grows by one gate. After $k$ steps the formula has about $2^k$ symbols, so $E(C)$ is exponentially larger than $C$.
