/** The icon set: the only file that imports the icon package. Each icon is named for the job it
 *  does, drawn in the light weight. An icon the set lacks is a gap to name, not an import to add. */
import type { Icon as Glyph, IconProps, IconWeight } from "@phosphor-icons/react";
import { cn } from "./cn";
import {
  ArchiveIcon as PhArchiveIcon,
  ArrowCounterClockwiseIcon,
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowsClockwiseIcon,
  ArrowsDownUpIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  ArrowUUpLeftIcon,
  ArrowUUpRightIcon,
  BellIcon,
  CalendarBlankIcon,
  CaretDownIcon,
  CaretLeftIcon,
  CaretRightIcon,
  CaretUpIcon,
  ChatCircleIcon,
  CheckCircleIcon,
  CheckIcon as PhCheckIcon,
  CircleIcon,
  CircleNotchIcon,
  ClockCounterClockwiseIcon,
  ClockIcon,
  CodeIcon as PhCodeIcon,
  CopyIcon as PhCopyIcon,
  CornersInIcon,
  CornersOutIcon,
  DesktopIcon,
  DotsSixVerticalIcon,
  DotsThreeIcon,
  DownloadSimpleIcon,
  ExportIcon,
  EyedropperIcon,
  EyeIcon,
  EyeSlashIcon,
  FileIcon as PhFileIcon,
  FolderIcon as PhFolderIcon,
  FunnelIcon,
  GearSixIcon,
  HouseSimpleIcon,
  ImageIcon as PhImageIcon,
  InfoIcon as PhInfoIcon,
  LinkSimpleIcon,
  ListBulletsIcon,
  ListIcon,
  ListNumbersIcon,
  LockSimpleIcon,
  MagnifyingGlassIcon,
  MagnifyingGlassMinusIcon,
  MagnifyingGlassPlusIcon,
  MicrophoneIcon,
  MinusIcon,
  MoonIcon,
  PaperclipIcon,
  PaperPlaneRightIcon,
  PauseIcon as PhPauseIcon,
  PencilSimpleIcon,
  PlayIcon as PhPlayIcon,
  PlusIcon,
  PushPinIcon,
  QuestionIcon,
  QuotesIcon,
  RowsIcon,
  SidebarSimpleIcon,
  SignOutIcon as PhSignOutIcon,
  SlidersHorizontalIcon,
  SortAscendingIcon as PhSortAscendingIcon,
  SortDescendingIcon as PhSortDescendingIcon,
  SpeakerHighIcon,
  SpeakerSlashIcon,
  SquaresFourIcon,
  StackIcon,
  StarIcon,
  StopIcon as PhStopIcon,
  SunIcon,
  TagIcon as PhTagIcon,
  TerminalIcon as PhTerminalIcon,
  TextAlignCenterIcon,
  TextAlignLeftIcon,
  TextAlignRightIcon,
  TextBIcon,
  TextHIcon,
  TextItalicIcon,
  TrashIcon,
  UploadSimpleIcon,
  UserCircleIcon,
  WarningCircleIcon,
  WarningIcon as PhWarningIcon,
  XIcon,
} from "@phosphor-icons/react";

export type { IconProps };
export type Icon = ((props: IconProps) => React.JSX.Element) & { displayName: string };

function job(glyph: Glyph, name: string, weight: IconWeight = "light", glyphClass?: string): Icon {
  const Shape = glyph;
  const Job = (props: IconProps) => <Shape weight={weight} {...props} className={cn(glyphClass, props.className)} />;
  Job.displayName = name;
  return Job;
}

// Move: where you are and where you go.
export const BackIcon = job(ArrowLeftIcon, "BackIcon");
export const GoIcon = job(ArrowRightIcon, "GoIcon");
export const ExternalIcon = job(ArrowUpRightIcon, "ExternalIcon");
// The carets sit 8 off centre in their 256 box, toward the way they point; moved back to centre.
export const PreviousIcon = job(CaretLeftIcon, "PreviousIcon", "light", "[&>path]:[translate:8px_0]");
export const NextIcon = job(CaretRightIcon, "NextIcon", "light", "[&>path]:[translate:-8px_0]");
export const ExpandIcon = job(CaretDownIcon, "ExpandIcon", "light", "[&>path]:[translate:0_-8px]");
export const CollapseIcon = job(CaretUpIcon, "CollapseIcon", "light", "[&>path]:[translate:0_8px]");
export const HomeIcon = job(HouseSimpleIcon, "HomeIcon");
export const MenuIcon = job(ListIcon, "MenuIcon");
export const SidebarIcon = job(SidebarSimpleIcon, "SidebarIcon");
export const MoreIcon = job(DotsThreeIcon, "MoreIcon");
export const DragIcon = job(DotsSixVerticalIcon, "DragIcon");
export const LatestIcon = job(ArrowDownIcon, "LatestIcon");

// Act: change the thing in front of you.
export const AddIcon = job(PlusIcon, "AddIcon");
export const SubtractIcon = job(MinusIcon, "SubtractIcon");
export const CloseIcon = job(XIcon, "CloseIcon");
export const DeleteIcon = job(TrashIcon, "DeleteIcon");
export const EditIcon = job(PencilSimpleIcon, "EditIcon");
export const CopyIcon = job(PhCopyIcon, "CopyIcon");
export const UndoIcon = job(ArrowUUpLeftIcon, "UndoIcon");
export const RedoIcon = job(ArrowUUpRightIcon, "RedoIcon");
export const ResetIcon = job(ArrowCounterClockwiseIcon, "ResetIcon");
export const RefreshIcon = job(ArrowsClockwiseIcon, "RefreshIcon");
export const SearchIcon = job(MagnifyingGlassIcon, "SearchIcon");
export const FilterIcon = job(FunnelIcon, "FilterIcon");
export const SortIcon = job(ArrowsDownUpIcon, "SortIcon");
export const SortAscendingIcon = job(PhSortAscendingIcon, "SortAscendingIcon");
export const SortDescendingIcon = job(PhSortDescendingIcon, "SortDescendingIcon");
export const SettingsIcon = job(GearSixIcon, "SettingsIcon");
export const AdjustIcon = job(SlidersHorizontalIcon, "AdjustIcon");

// Send and keep: move things in and out, and mark what to keep.
export const ShareIcon = job(ExportIcon, "ShareIcon");
export const DownloadIcon = job(DownloadSimpleIcon, "DownloadIcon");
export const UploadIcon = job(UploadSimpleIcon, "UploadIcon");
export const LinkIcon = job(LinkSimpleIcon, "LinkIcon");
export const AttachIcon = job(PaperclipIcon, "AttachIcon");
export const SendIcon = job(PaperPlaneRightIcon, "SendIcon");
export const CommentIcon = job(ChatCircleIcon, "CommentIcon");
export const PinIcon = job(PushPinIcon, "PinIcon");
export const FavouriteIcon = job(StarIcon, "FavouriteIcon");
export const TagIcon = job(PhTagIcon, "TagIcon");
export const ArchiveIcon = job(PhArchiveIcon, "ArchiveIcon");
export const ShowIcon = job(EyeIcon, "ShowIcon");
export const HideIcon = job(EyeSlashIcon, "HideIcon");

// Files: the interface's own objects, for a tree, a picker or an attachment.
export const FileIcon = job(PhFileIcon, "FileIcon");
export const FolderIcon = job(PhFolderIcon, "FolderIcon");
export const ImageIcon = job(PhImageIcon, "ImageIcon");
export const CodeIcon = job(PhCodeIcon, "CodeIcon");
export const TerminalIcon = job(PhTerminalIcon, "TerminalIcon");

// View: how a canvas or a collection is shown.
export const GridViewIcon = job(SquaresFourIcon, "GridViewIcon");
export const ListViewIcon = job(RowsIcon, "ListViewIcon");
export const ZoomInIcon = job(MagnifyingGlassPlusIcon, "ZoomInIcon");
export const ZoomOutIcon = job(MagnifyingGlassMinusIcon, "ZoomOutIcon");
export const FullscreenIcon = job(CornersOutIcon, "FullscreenIcon");
export const ExitFullscreenIcon = job(CornersInIcon, "ExitFullscreenIcon");
export const LayersIcon = job(StackIcon, "LayersIcon");
export const PickColourIcon = job(EyedropperIcon, "PickColourIcon");

// Text: a writing surface's toolbar.
export const BoldIcon = job(TextBIcon, "BoldIcon");
export const ItalicIcon = job(TextItalicIcon, "ItalicIcon");
export const HeadingIcon = job(TextHIcon, "HeadingIcon");
export const BulletListIcon = job(ListBulletsIcon, "BulletListIcon");
export const NumberedListIcon = job(ListNumbersIcon, "NumberedListIcon");
export const QuoteIcon = job(QuotesIcon, "QuoteIcon");
export const AlignLeftIcon = job(TextAlignLeftIcon, "AlignLeftIcon");
export const AlignCentreIcon = job(TextAlignCenterIcon, "AlignCentreIcon");
export const AlignRightIcon = job(TextAlignRightIcon, "AlignRightIcon");

// Play: media, motion and sound.
export const PlayIcon = job(PhPlayIcon, "PlayIcon");
export const PauseIcon = job(PhPauseIcon, "PauseIcon");
export const StopIcon = job(PhStopIcon, "StopIcon");
export const SoundOnIcon = job(SpeakerHighIcon, "SoundOnIcon");
export const SoundOffIcon = job(SpeakerSlashIcon, "SoundOffIcon");
export const DictateIcon = job(MicrophoneIcon, "DictateIcon");

// State: what is true of a thing now.
const checkLiftedToOpticalCentre = "[&>path]:[translate:-4px_-12px]";
export const CheckIcon = job(PhCheckIcon, "CheckIcon", "light", checkLiftedToOpticalCentre);
export const DotIcon = job(CircleIcon, "DotIcon", "fill");
export const LoadingIcon = job(CircleNotchIcon, "LoadingIcon");
export const DoneIcon = job(CheckCircleIcon, "DoneIcon");
export const WarningIcon = job(PhWarningIcon, "WarningIcon");
export const ErrorIcon = job(WarningCircleIcon, "ErrorIcon");
export const InfoIcon = job(PhInfoIcon, "InfoIcon");
export const HelpIcon = job(QuestionIcon, "HelpIcon");
export const LockedIcon = job(LockSimpleIcon, "LockedIcon");
export const IncreaseIcon = job(ArrowUpIcon, "IncreaseIcon");
export const DecreaseIcon = job(ArrowDownIcon, "DecreaseIcon");

// App: the frame around the work.
export const DateIcon = job(CalendarBlankIcon, "DateIcon");
export const TimeIcon = job(ClockIcon, "TimeIcon");
export const HistoryIcon = job(ClockCounterClockwiseIcon, "HistoryIcon");
export const NotificationsIcon = job(BellIcon, "NotificationsIcon");
export const AccountIcon = job(UserCircleIcon, "AccountIcon");
export const SignOutIcon = job(PhSignOutIcon, "SignOutIcon");
export const LightSchemeIcon = job(SunIcon, "LightSchemeIcon");
export const DarkSchemeIcon = job(MoonIcon, "DarkSchemeIcon");
export const SystemSchemeIcon = job(DesktopIcon, "SystemSchemeIcon");

/** The set in the order the icon sheet draws it, each with the job it does. */
export const ICON_GROUPS: readonly { name: string; icons: readonly (readonly [Icon, string])[] }[] = [
  {
    name: "Move",
    icons: [
      [BackIcon, "back to where you came from"],
      [GoIcon, "a link or action that takes you on"],
      [ExternalIcon, "opens outside the app"],
      [PreviousIcon, "previous page, month or item"],
      [NextIcon, "next item; one level in; a row's end"],
      [ExpandIcon, "opens a fold, a menu or a select"],
      [CollapseIcon, "closes a fold; more above"],
      [HomeIcon, "the app's start"],
      [MenuIcon, "opens navigation on a narrow screen"],
      [SidebarIcon, "shows or hides the sidebar"],
      [MoreIcon, "more actions for this thing"],
      [DragIcon, "a handle to drag or resize"],
      [LatestIcon, "jump to the newest, at the end"],
    ],
  },
  {
    name: "Act",
    icons: [
      [AddIcon, "add one; a stepper's plus"],
      [SubtractIcon, "take one away; a stepper's minus"],
      [CloseIcon, "close, dismiss or clear"],
      [DeleteIcon, "delete for good"],
      [EditIcon, "edit or rename"],
      [CopyIcon, "copy to the clipboard"],
      [UndoIcon, "undo"],
      [RedoIcon, "redo"],
      [ResetIcon, "back to the default value"],
      [RefreshIcon, "reload or sync now"],
      [SearchIcon, "search or find"],
      [FilterIcon, "narrow what is shown"],
      [SortIcon, "a column that can be sorted"],
      [SortAscendingIcon, "sorted low to high"],
      [SortDescendingIcon, "sorted high to low"],
      [SettingsIcon, "the app's settings"],
      [AdjustIcon, "options for this view"],
    ],
  },
  {
    name: "Send and keep",
    icons: [
      [ShareIcon, "share or export"],
      [DownloadIcon, "save a file to the device"],
      [UploadIcon, "add a file from the device"],
      [LinkIcon, "copy or add a link"],
      [AttachIcon, "attach a file to a message"],
      [SendIcon, "send what was written"],
      [CommentIcon, "comments on this thing"],
      [PinIcon, "keep at the top"],
      [FavouriteIcon, "mark as a favourite"],
      [TagIcon, "label with a tag"],
      [ArchiveIcon, "put away, not deleted"],
      [ShowIcon, "show; visible"],
      [HideIcon, "hide; hidden"],
    ],
  },
  {
    name: "Files",
    icons: [
      [FileIcon, "a file in a tree or a picker"],
      [FolderIcon, "a folder in a tree"],
      [ImageIcon, "insert or replace a picture"],
      [CodeIcon, "view the source"],
      [TerminalIcon, "a command or its output"],
    ],
  },
  {
    name: "View",
    icons: [
      [GridViewIcon, "show as a grid"],
      [ListViewIcon, "show as a list"],
      [ZoomInIcon, "zoom in"],
      [ZoomOutIcon, "zoom out"],
      [FullscreenIcon, "fill the screen"],
      [ExitFullscreenIcon, "leave full screen"],
      [LayersIcon, "the layers of a canvas"],
      [PickColourIcon, "pick a colour from the canvas"],
    ],
  },
  {
    name: "Text",
    icons: [
      [BoldIcon, "bold"],
      [ItalicIcon, "italic"],
      [HeadingIcon, "make a heading"],
      [BulletListIcon, "a bulleted list"],
      [NumberedListIcon, "a numbered list"],
      [QuoteIcon, "a quote"],
      [AlignLeftIcon, "align text left"],
      [AlignCentreIcon, "centre text"],
      [AlignRightIcon, "align text right"],
    ],
  },
  {
    name: "Play",
    icons: [
      [PlayIcon, "play or run"],
      [PauseIcon, "pause"],
      [StopIcon, "stop"],
      [SoundOnIcon, "sound is on"],
      [SoundOffIcon, "sound is off"],
      [DictateIcon, "speak instead of typing"],
    ],
  },
  {
    name: "State",
    icons: [
      [CheckIcon, "picked, on, confirmed"],
      [DotIcon, "the picked one of several"],
      [LoadingIcon, "working; spins"],
      [DoneIcon, "finished"],
      [WarningIcon, "needs care"],
      [ErrorIcon, "failed or blocked"],
      [InfoIcon, "more about this"],
      [HelpIcon, "how this works"],
      [LockedIcon, "locked; cannot change"],
      [IncreaseIcon, "a figure went up"],
      [DecreaseIcon, "a figure went down"],
    ],
  },
  {
    name: "App",
    icons: [
      [DateIcon, "pick a date"],
      [TimeIcon, "a time or a duration"],
      [HistoryIcon, "past versions or activity"],
      [NotificationsIcon, "notifications"],
      [AccountIcon, "your account"],
      [SignOutIcon, "sign out"],
      [LightSchemeIcon, "light scheme"],
      [DarkSchemeIcon, "dark scheme"],
      [SystemSchemeIcon, "follow the system scheme"],
    ],
  },
];
