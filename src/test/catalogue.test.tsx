import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { catalogueCategories, getCategoryProducts, shopContent } from "@/data/catalogue";
import { CatalogueHome } from "@/routes/index";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  window.history.replaceState({}, "", "/");
});

describe("IR RAMDURG  catalogue", () => {
  it("shows the Sarees gallery by default on the homepage", () => {
    const homeUrl = window.location.href;
    render(<CatalogueHome />);

    const navigation = document.querySelector("#categories");
    const storyHeading = screen.getByRole("heading", { name: "OUR STORY" });
    expect(navigation).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Sarees collection" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Sarees$/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(window.location.href).toBe(homeUrl);
    expect(
      navigation!.compareDocumentPosition(storyHeading) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it.each(catalogueCategories)("opens only the $name gallery", (category) => {
    const homeUrl = window.location.href;
    render(<CatalogueHome />);

    const categoryButton = screen.getByRole("button", {
      name: new RegExp(`^${category.name}$`, "i"),
    });
    fireEvent.click(categoryButton);

    const gallery = screen.getByRole("region", {
      name: `${category.name} collection`,
    });
    expect(
      screen.getByRole("heading", { name: `${category.name.toUpperCase()}` }),
    ).toBeInTheDocument();
    expect(within(gallery).getAllByRole("listitem")).toHaveLength(6);
    expect(screen.getAllByRole("region", { name: /collection/i })).toHaveLength(2); // hero slider + gallery
    expect(categoryButton).toHaveAttribute("aria-pressed", "true");
    expect(window.location.href).toBe(homeUrl);
  });

  it.each(catalogueCategories)("filters image paths to the $name folder", (category) => {
    const products = [
      { name: "matching photo", image: `${category.imageFolder}garment.jpg` },
      { name: "other category photo", image: "/images/wrong-category/garment.jpg" },
    ];
    expect(getCategoryProducts({ ...category, products }).map((product) => product.image)).toEqual([
      `${category.imageFolder}garment.jpg`,
    ]);
  });

  it("replaces the previous gallery when another category is selected", () => {
    const homeUrl = window.location.href;
    render(<CatalogueHome />);

    fireEvent.click(screen.getByRole("button", { name: /^Sarees$/i }));
    fireEvent.click(screen.getByRole("button", { name: /^Mens Wear$/i }));

    expect(screen.queryByRole("region", { name: "Sarees collection" })).not.toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Mens Wear collection" })).toBeInTheDocument();
    expect(screen.getAllByRole("region", { name: /collection/i })).toHaveLength(2); // hero slider + gallery
    expect(window.location.href).toBe(homeUrl);
  });

  it("selects categories from the footer without changing the homepage URL", () => {
    const homeUrl = window.location.href;
    render(<CatalogueHome />);

    const collectionsNav = screen.getByRole("navigation", { name: "Our collections" });
    fireEvent.click(within(collectionsNav).getByRole("link", { name: /^Mens Wear$/i }));

    expect(screen.getByRole("region", { name: "Mens Wear collection" })).toBeInTheDocument();
    expect(window.location.href).toBe(homeUrl);
  });

  it("rotates through exactly five banner slides", () => {
    vi.useFakeTimers();
    const { container } = render(<CatalogueHome />);

    expect(container.querySelectorAll('[aria-roledescription="slide"]')).toHaveLength(5);
    expect(screen.getByRole("group", { name: "Slide 1 of 5" })).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(screen.getByRole("group", { name: "Slide 2 of 5" })).toBeInTheDocument();
  });

  it("uses the configured Instagram URL and leaves Facebook without a fake URL", () => {
    render(<CatalogueHome />);

    const instagram = screen.getByRole("link", { name: "Follow IR RAMDURG  on Instagram" });
    expect(instagram).toHaveAttribute("href", "https://www.instagram.com/irramdurg/");
    expect(instagram).toHaveAttribute("target", "_blank");
    expect(
      screen.queryByRole("img", { name: "Facebook page link will be added" }),
    ).not.toBeInTheDocument();
  });

  it("shows all department WhatsApp destinations with their department messages", () => {
    render(<CatalogueHome />);
    fireEvent.click(screen.getByRole("button", { name: "WhatsApp" }));

    const menu = screen.getByRole("region", { name: "WhatsApp department options" });
    const links = within(menu).getAllByRole("link");
    expect(links).toHaveLength(4);
    shopContent.departmentContacts.forEach((contact) => {
      const link = links.find((candidate) =>
        candidate.getAttribute("href")?.startsWith(`https://wa.me/${contact.phone}?`),
      );
      expect(link).toBeDefined();
      expect(link).toHaveAttribute(
        "href",
        expect.stringContaining(encodeURIComponent(contact.whatsappMessage)),
      );
      expect(link).toHaveAttribute("target", "_blank");
    });
  });

  it("shows all department telephone links in the floating call menu", () => {
    render(<CatalogueHome />);
    fireEvent.click(screen.getByRole("button", { name: "Call" }));

    const menu = screen.getByRole("region", { name: "Call department options" });
    const links = within(menu).getAllByRole("link");
    expect(links).toHaveLength(4);
    expect(links.map((link) => link.getAttribute("href"))).toEqual(
      shopContent.departmentContacts.map((contact) => `tel:${contact.phone}`),
    );
  });

  it("uses the supplied showroom directions URL and verified map coordinates", () => {
    render(<CatalogueHome />);

    const directions = screen.getAllByRole("link", { name: /GET DIRECTIONS/i });
    expect(directions.length).toBeGreaterThanOrEqual(1);
    directions.forEach((link) => {
      expect(link).toHaveAttribute("href", shopContent.mapsDestination);
      expect(link).toHaveAttribute("target", "_blank");
    });
    expect(screen.getByTitle("Map showing IR RAMDURG TEXTTILES in Mudhol")).toHaveAttribute(
      "src",
      shopContent.mapsEmbed,
    );
    expect(screen.getAllByText("M G Road, Mudhol, Karnataka - 587313, India")).toHaveLength(2);
  });
});
