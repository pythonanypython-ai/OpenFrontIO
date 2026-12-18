import { LitElement, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";

/**
 * Former Steam promo button. Renders nothing: Voxa War has no Steam listing
 * yet, and obsolete promotional links must not point to another game.
 * The element stays registered for layout/API compatibility.
 */
@customElement("steam-wishlist-button")
export class SteamWishlistButton extends LitElement {
  /** UTM campaign identifying the placement (unused while promo is disabled). */
  @property({ type: String }) campaign = "";

  createRenderRoot() {
    return this;
  }

  render() {
    return nothing;
  }
}
