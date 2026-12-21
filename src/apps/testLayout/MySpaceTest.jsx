// EXAMPLE PAGE: copy this file to start a new page.
import { RetroPage, Columns, Column, Box, NavLinks, ContactBox } from '../../retro'

export default function MySpaceTest() {
  return (
    <RetroPage theme="myspaceRed">
      <Columns>
        <Column>
          <Box title="Tom">
            <p>Welcome to my 2006 profile!</p>
            <NavLinks links={[{ label: 'Home', href: '#/' }, { label: 'Pics', href: '#/test' }]} />
          </Box>
          <ContactBox name="Tom" links={[{ label: 'Send Message', href: '#/test' }, { label: 'Add to Friends', href: '#/test' }]} />
        </Column>
        <Column>
          <Box title="About me">
            <p>Write anything here. Images work too.</p>
          </Box>
        </Column>
      </Columns>
    </RetroPage>
  )
}
