import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EvidenceProvider, useEvidence } from "./EvidenceDrawer";

function EvidenceHarness() {
  const { open } = useEvidence();
  return (
    <button
      type="button"
      onClick={() =>
        open({
          title: "Test evidence",
          passageIds: [],
          extra: <button type="button">Review decision</button>,
        })
      }
    >
      Open evidence
    </button>
  );
}

describe("EvidenceProvider focus management", () => {
  it("traps forward and backward tab navigation inside the evidence drawer", () => {
    render(
      <EvidenceProvider>
        <EvidenceHarness />
      </EvidenceProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Open evidence" }));
    const close = screen.getByRole("button", { name: "Close evidence" });
    const review = screen.getByRole("button", { name: "Review decision" });

    review.focus();
    fireEvent.keyDown(review, { key: "Tab" });
    expect(close).toHaveFocus();

    close.focus();
    fireEvent.keyDown(close, { key: "Tab", shiftKey: true });
    expect(review).toHaveFocus();
  });
});
