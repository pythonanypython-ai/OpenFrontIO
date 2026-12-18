import { LitElement, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";

/**
 * Former Steam store promo slot.
 *
 * Voxa War does not currently have a Steam listing, so this element renders
 * nothing rather than linking to another game's store page. The custom
 * element stays registered so existing placements and translations keep
 * working; it can be re-enabled when an official Voxa War listing exists.
 */
@customElement("steam-wishlist")
export class SteamWishlist extends LitElement {
  /** UTM campaign identifying the placement (unused while promo is disabled). */
  @property({ type: String }) campaign = "";

  /** Kept for API compatibility with placements that toggle visibility. */
  @property({ type: Boolean }) active = true;

  createRenderRoot() {
    return this;
  }

  render() {
    return nothing;
  }
}
