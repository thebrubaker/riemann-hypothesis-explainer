/** A bottom sheet on the kit's Drawer, set for a phone: a grabber that shows in both schemes,
 *  20 px corners, the home-bar inset kept clear, and controls one step brighter than they sit on
 *  the page, since --control nearly matches --popover in dark. */
import type { ReactNode } from "react";
import { Drawer as Vaul } from "vaul";
import { Drawer, DrawerContent } from "../drawer";
import { CheckIcon } from "../icons";
import { cn } from "../cn";

function PhoneSheet({
  open,
  onClose,
  title,
  description,
  children,
  className,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Read by a screen reader only; the sheet's contents say it to the eye. */
  description: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Drawer open={open} onOpenChange={(o) => !o && onClose()}>
      <DrawerContent
        handleClassName="mt-2 h-[5px] w-9 bg-control-amount"
        className={cn(
          "data-[vaul-drawer-direction=bottom]:max-h-[92dvh] data-[vaul-drawer-direction=bottom]:rounded-t-[20px] px-5 pb-[calc(env(safe-area-inset-bottom)+1.25rem)] [--control:var(--control-hover)]",
          className,
        )}
      >
        <Vaul.Title className="mt-4 text-phone-title text-foreground">{title}</Vaul.Title>
        <Vaul.Description className="sr-only">{description}</Vaul.Description>
        {children}
      </DrawerContent>
    </Drawer>
  );
}

/** One of a short list, picked with a tap; the sheet closes on the pick. */
function ChoiceList<T extends string>({
  value,
  options,
  onPick,
}: {
  value: T;
  options: readonly { value: T; label: string }[];
  onPick: (value: T) => void;
}) {
  return (
    <ul role="listbox" className="mt-3 -mx-2">
      {options.map((o) => {
        const on = o.value === value;
        return (
          <li key={o.value}>
            <button
              type="button"
              role="option"
              aria-selected={on}
              onClick={() => onPick(o.value)}
              className="flex h-12 w-full items-center justify-between rounded-xl px-2 text-left text-phone-body outline-none press focus-visible:bg-control active:bg-control [-webkit-tap-highlight-color:transparent]"
            >
              <span className="phone-label">{o.label}</span>
              {on && <CheckIcon className="size-5" />}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export { ChoiceList, PhoneSheet };
